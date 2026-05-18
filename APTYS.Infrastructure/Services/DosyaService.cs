using APTYS.Core.DTOs.Dosya;
using APTYS.Core.Entities;
using APTYS.Core.Enums;
using APTYS.Core.Interfaces;
using APTYS.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;

namespace APTYS.Infrastructure.Services;

public class DosyaService : IDosyaService
{
    private readonly ApplicationDbContext _context;
    private readonly string _uploadKoku;
    private readonly IBildirimService _bildirimService;

    private static readonly HashSet<string> IzinVerilenUzantilar = new(StringComparer.OrdinalIgnoreCase)
    {
        ".pdf", ".doc", ".docx", ".xls", ".xlsx", ".ppt", ".pptx",
        ".txt", ".zip", ".rar", ".png", ".jpg", ".jpeg"
    };

    private const long MaksimumBoyut = 25 * 1024 * 1024; // 25 MB

    public DosyaService(ApplicationDbContext context, IConfiguration configuration, IBildirimService bildirimService)
    {
        _context = context;
        _bildirimService = bildirimService;
        var kok = configuration["DosyaDepolama:Kok"];
        _uploadKoku = string.IsNullOrEmpty(kok) ? Path.Combine(AppContext.BaseDirectory, "uploads") : kok;
    }

    public async Task<(bool basarili, string? hata, DosyaYanitDto? dosya)> YukleAsync(
        string ogrenciId, DosyaYuklemeDto dto)
    {
        if (dto.Akis == Stream.Null || dto.Boyut == 0)
            return (false, "Geçerli bir dosya seçilmedi.", null);

        if (dto.Boyut > MaksimumBoyut)
            return (false, "Dosya boyutu 25 MB sınırını aşıyor.", null);

        var uzanti = Path.GetExtension(dto.DosyaAdi);
        if (!IzinVerilenUzantilar.Contains(uzanti))
            return (false, $"'{uzanti}' uzantılı dosyalar desteklenmiyor.", null);

        var onayliBasvuru = await _context.ProjeBasvurulari
            .FirstOrDefaultAsync(b => b.OgrenciId == ogrenciId && b.Durum == BasvuruDurumu.Onaylandi);

        if (onayliBasvuru == null)
            return (false, "Dosya yükleyebilmek için onaylanmış bir proje başvurunuz olması gerekmektedir.", null);

        var klasorYolu = Path.Combine(_uploadKoku, onayliBasvuru.Id.ToString());
        Directory.CreateDirectory(klasorYolu);

        var benzersizAd = $"{Guid.NewGuid()}{uzanti}";
        var fizikselYol = Path.Combine(klasorYolu, benzersizAd);

        await using (var akis = File.Create(fizikselYol))
            await dto.Akis.CopyToAsync(akis);

        var kayit = new ProjeDosyasi
        {
            DosyaAdi = benzersizAd,
            OrijinalAd = dto.DosyaAdi,
            DosyaYolu = fizikselYol,
            DosyaBoyutu = dto.Boyut,
            DosyaTuru = dto.IcerikTuru,
            HaftaNo = dto.HaftaNo,
            YuklemeTarihi = DateTime.UtcNow,
            OgrenciId = ogrenciId,
            BasvuruId = onayliBasvuru.Id
        };

        _context.ProjeDosyalari.Add(kayit);
        await _context.SaveChangesAsync();

        // Danışmana bildirim gönder
        var ogrenci = await _context.Users.FindAsync(ogrenciId);
        var basvuruNav = await _context.ProjeBasvurulari
            .FirstOrDefaultAsync(b => b.OgrenciId == ogrenciId && b.Durum == BasvuruDurumu.Onaylandi);
        if (basvuruNav != null)
        {
            var ogrenciAdi = ogrenci?.AdSoyad ?? "Bir öğrenci";
            await _bildirimService.BildirimOlustur(
                basvuruNav.DanismanId,
                "Yeni Dosya Yüklendi",
                $"{ogrenciAdi} yeni bir dosya yükledi: {dto.DosyaAdi}",
                $"/dashboard/ogrenci/{ogrenciId}/dosyalar");
        }

        return (true, null, await GetByIdAsync(kayit.Id));
    }

    public async Task<List<DosyaYanitDto>> OgrenciDosyalariniGetirAsync(string ogrenciId)
    {
        var liste = await _context.ProjeDosyalari
            .Include(d => d.Ogrenci)
            .Include(d => d.Basvuru)
            .Where(d => d.OgrenciId == ogrenciId)
            .OrderByDescending(d => d.YuklemeTarihi)
            .ToListAsync();

        return liste.Select(MapToDto).ToList();
    }

    public async Task<List<DosyaYanitDto>> OgrenciDosyalariniDanismanIcinGetirAsync(
        string ogrenciId, string danismanId)
    {
        var basvuruVarMi = await _context.ProjeBasvurulari
            .AnyAsync(b => b.OgrenciId == ogrenciId
                        && b.DanismanId == danismanId
                        && b.Durum == BasvuruDurumu.Onaylandi);

        if (!basvuruVarMi) return [];

        return await OgrenciDosyalariniGetirAsync(ogrenciId);
    }

    public async Task<(bool basarili, string? hata, string? fizikselYol, string? orijinalAd, string? dosyaTuru)> IndirAsync(
        int id, string kullaniciId, bool danismanMi)
    {
        var kayit = await _context.ProjeDosyalari
            .Include(d => d.Basvuru)
            .FirstOrDefaultAsync(d => d.Id == id);

        if (kayit == null)
            return (false, "Dosya bulunamadı.", null, null, null);

        if (!danismanMi && kayit.OgrenciId != kullaniciId)
            return (false, "Bu dosyaya erişim yetkiniz yok.", null, null, null);

        if (danismanMi)
        {
            var yetkiVarMi = await _context.ProjeBasvurulari
                .AnyAsync(b => b.Id == kayit.BasvuruId
                            && b.DanismanId == kullaniciId
                            && b.Durum == BasvuruDurumu.Onaylandi);

            if (!yetkiVarMi)
                return (false, "Bu dosyaya erişim yetkiniz yok.", null, null, null);
        }

        if (!File.Exists(kayit.DosyaYolu))
            return (false, "Fiziksel dosya bulunamadı.", null, null, null);

        return (true, null, kayit.DosyaYolu, kayit.OrijinalAd, kayit.DosyaTuru);
    }

    public async Task<(bool basarili, string? hata)> SilAsync(int id, string ogrenciId)
    {
        var kayit = await _context.ProjeDosyalari
            .FirstOrDefaultAsync(d => d.Id == id && d.OgrenciId == ogrenciId);

        if (kayit == null)
            return (false, "Dosya bulunamadı veya bu işlem için yetkiniz yok.");

        if (File.Exists(kayit.DosyaYolu))
            File.Delete(kayit.DosyaYolu);

        _context.ProjeDosyalari.Remove(kayit);
        await _context.SaveChangesAsync();
        return (true, null);
    }

    private async Task<DosyaYanitDto> GetByIdAsync(int id)
    {
        var d = await _context.ProjeDosyalari
            .Include(x => x.Ogrenci)
            .Include(x => x.Basvuru)
            .FirstAsync(x => x.Id == id);
        return MapToDto(d);
    }

    private static DosyaYanitDto MapToDto(ProjeDosyasi d) => new()
    {
        Id = d.Id,
        OrijinalAd = d.OrijinalAd,
        DosyaBoyutu = d.DosyaBoyutu,
        DosyaTuru = d.DosyaTuru,
        HaftaNo = d.HaftaNo,
        YuklemeTarihi = d.YuklemeTarihi,
        OgrenciId = d.OgrenciId,
        OgrenciAdi = d.Ogrenci?.AdSoyad ?? d.Ogrenci?.Email ?? string.Empty,
        BasvuruId = d.BasvuruId,
        ProjeAdi = d.Basvuru?.ProjeAdi ?? string.Empty
    };
}
