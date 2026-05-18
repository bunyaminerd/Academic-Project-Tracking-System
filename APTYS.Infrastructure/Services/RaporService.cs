using APTYS.Core.DTOs.Rapor;
using APTYS.Core.Entities;
using APTYS.Core.Enums;
using APTYS.Core.Interfaces;
using APTYS.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace APTYS.Infrastructure.Services;

public class RaporService : IRaporService
{
    private readonly ApplicationDbContext _context;
    private readonly IRaporTalebiService _talepService;
    private readonly IBildirimService _bildirimService;

    public RaporService(ApplicationDbContext context, IRaporTalebiService talepService, IBildirimService bildirimService)
    {
        _context = context;
        _talepService = talepService;
        _bildirimService = bildirimService;
    }

    public async Task<(bool basarili, string? hata, RaporYanitDto? rapor)> OlusturAsync(
        string ogrenciId, RaporOlusturDto dto)
    {
        var onayliBasvuru = await _context.ProjeBasvurulari
            .FirstOrDefaultAsync(b => b.OgrenciId == ogrenciId && b.Durum == BasvuruDurumu.Onaylandi);

        if (onayliBasvuru == null)
            return (false, "Rapor ekleyebilmek için onaylanmış bir proje başvurunuz olması gerekmektedir.", null);

        var haftaVarMi = await _context.HaftalikRaporlar
            .AnyAsync(r => r.OgrenciId == ogrenciId && r.HaftaNo == dto.HaftaNo);

        if (haftaVarMi)
            return (false, $"{dto.HaftaNo}. hafta için zaten bir rapor mevcut.", null);

        var rapor = new HaftalikRapor
        {
            HaftaNo = dto.HaftaNo,
            Baslik = dto.Baslik,
            Icerik = dto.Icerik,
            Tamamlandi = dto.Tamamlandi,
            RaporTarihi = dto.RaporTarihi.Kind == DateTimeKind.Utc
                ? dto.RaporTarihi : dto.RaporTarihi.ToUniversalTime(),
            OlusturulmaTarihi = DateTime.UtcNow,
            OgrenciId = ogrenciId,
            BasvuruId = onayliBasvuru.Id
        };

        _context.HaftalikRaporlar.Add(rapor);
        await _context.SaveChangesAsync();

        // Bu hafta için bekleyen rapor talepleri varsa otomatik kapat
        await _talepService.KarsilandiOlarakIsaretle(ogrenciId, dto.HaftaNo);

        // Danışmana bildirim gönder
        var onayliBasvuruNav = await _context.ProjeBasvurulari
            .Include(b => b.Ogrenci)
            .FirstOrDefaultAsync(b => b.OgrenciId == ogrenciId && b.Durum == BasvuruDurumu.Onaylandi);

        if (onayliBasvuruNav != null)
        {
            var ogrenciAdi = onayliBasvuruNav.Ogrenci?.AdSoyad ?? "Bir öğrenci";
            await _bildirimService.BildirimOlustur(
                onayliBasvuruNav.DanismanId,
                "Yeni Haftalık Rapor",
                $"{ogrenciAdi} {dto.HaftaNo}. hafta raporunu gönderdi.",
                $"/dashboard/ogrenci/{ogrenciId}/raporlar");
        }

        return (true, null, await GetByIdAsync(rapor.Id));
    }

    public async Task<List<RaporYanitDto>> OgrenciRaporlariniGetirAsync(string ogrenciId)
    {
        var liste = await _context.HaftalikRaporlar
            .Include(r => r.Ogrenci)
            .Include(r => r.Basvuru)
            .Where(r => r.OgrenciId == ogrenciId)
            .OrderBy(r => r.HaftaNo)
            .ToListAsync();

        return liste.Select(MapToDto).ToList();
    }

    public async Task<List<RaporYanitDto>> OgrenciRaporlariniDanismanIcinGetirAsync(
        string ogrenciId, string danismanId)
    {
        var basvuruVarMi = await _context.ProjeBasvurulari
            .AnyAsync(b => b.OgrenciId == ogrenciId
                        && b.DanismanId == danismanId
                        && b.Durum == BasvuruDurumu.Onaylandi);

        if (!basvuruVarMi) return [];

        var liste = await _context.HaftalikRaporlar
            .Include(r => r.Ogrenci)
            .Include(r => r.Basvuru)
            .Where(r => r.OgrenciId == ogrenciId)
            .OrderBy(r => r.HaftaNo)
            .ToListAsync();

        return liste.Select(MapToDto).ToList();
    }

    public async Task<(bool basarili, string? hata, RaporYanitDto? rapor)> GuncelleAsync(
        int id, string ogrenciId, RaporGuncelleDto dto)
    {
        var rapor = await _context.HaftalikRaporlar
            .Include(r => r.Ogrenci)
            .Include(r => r.Basvuru)
            .FirstOrDefaultAsync(r => r.Id == id && r.OgrenciId == ogrenciId);

        if (rapor == null)
            return (false, "Rapor bulunamadı veya bu işlem için yetkiniz yok.", null);

        rapor.Baslik = dto.Baslik;
        rapor.Icerik = dto.Icerik;
        rapor.Tamamlandi = dto.Tamamlandi;
        rapor.RaporTarihi = dto.RaporTarihi.Kind == DateTimeKind.Utc
            ? dto.RaporTarihi : dto.RaporTarihi.ToUniversalTime();
        rapor.GuncellemeTarihi = DateTime.UtcNow;

        await _context.SaveChangesAsync();
        return (true, null, MapToDto(rapor));
    }

    public async Task<(bool basarili, string? hata)> SilAsync(int id, string ogrenciId)
    {
        var rapor = await _context.HaftalikRaporlar
            .FirstOrDefaultAsync(r => r.Id == id && r.OgrenciId == ogrenciId);

        if (rapor == null)
            return (false, "Rapor bulunamadı veya bu işlem için yetkiniz yok.");

        _context.HaftalikRaporlar.Remove(rapor);
        await _context.SaveChangesAsync();
        return (true, null);
    }

    private async Task<RaporYanitDto> GetByIdAsync(int id)
    {
        var r = await _context.HaftalikRaporlar
            .Include(x => x.Ogrenci)
            .Include(x => x.Basvuru)
            .FirstAsync(x => x.Id == id);
        return MapToDto(r);
    }

    private static RaporYanitDto MapToDto(HaftalikRapor r) => new()
    {
        Id = r.Id,
        HaftaNo = r.HaftaNo,
        Baslik = r.Baslik,
        Icerik = r.Icerik,
        Tamamlandi = r.Tamamlandi,
        RaporTarihi = r.RaporTarihi,
        OlusturulmaTarihi = r.OlusturulmaTarihi,
        GuncellemeTarihi = r.GuncellemeTarihi,
        OgrenciId = r.OgrenciId,
        OgrenciAdi = r.Ogrenci?.AdSoyad ?? r.Ogrenci?.Email ?? string.Empty,
        BasvuruId = r.BasvuruId,
        ProjeAdi = r.Basvuru?.ProjeAdi ?? string.Empty
    };
}
