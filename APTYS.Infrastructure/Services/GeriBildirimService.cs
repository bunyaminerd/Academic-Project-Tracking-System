using APTYS.Core.DTOs.GeriBildirim;
using APTYS.Core.Entities;
using APTYS.Core.Enums;
using APTYS.Core.Interfaces;
using APTYS.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace APTYS.Infrastructure.Services;

public class GeriBildirimService : IGeriBildirimService
{
    private readonly ApplicationDbContext _context;
    private readonly IBildirimService _bildirimService;

    public GeriBildirimService(ApplicationDbContext context, IBildirimService bildirimService)
    {
        _context = context;
        _bildirimService = bildirimService;
    }

    public async Task<(bool basarili, string? hata, GeriBildirimYanitDto? bildirim)> OlusturVeyaGuncelleAsync(
        string danismanId, GeriBildirimOlusturDto dto)
    {
        // Danışmanın bu öğrenciye danışmanlık yaptığını doğrula
        var basvuruVarMi = await _context.ProjeBasvurulari
            .AnyAsync(b => b.OgrenciId == dto.OgrenciId
                        && b.DanismanId == danismanId
                        && b.Durum == BasvuruDurumu.Onaylandi);

        if (!basvuruVarMi)
            return (false, "Bu öğrenci için geri bildirim verme yetkiniz yok.", null);

        // Raporun bu öğrenciye ait olduğunu doğrula
        var rapor = await _context.HaftalikRaporlar
            .FirstOrDefaultAsync(r => r.Id == dto.RaporId && r.OgrenciId == dto.OgrenciId);

        if (rapor == null)
            return (false, "Rapor bulunamadı.", null);

        // Upsert: aynı rapora daha önce bildirim verilmişse güncelle
        var mevcut = await _context.DanismanGeriBildirimleri
            .FirstOrDefaultAsync(g => g.RaporId == dto.RaporId);

        if (mevcut != null)
        {
            mevcut.Not = dto.Not;
            mevcut.Durum = dto.Durum;
            mevcut.GuncellemeTarihi = DateTime.UtcNow;
            await _context.SaveChangesAsync();
            return (true, null, await GetByIdAsync(mevcut.Id));
        }

        var yeni = new DanismanGeriBildirimi
        {
            Not = dto.Not,
            Durum = dto.Durum,
            OlusturulmaTarihi = DateTime.UtcNow,
            DanismanId = danismanId,
            OgrenciId = dto.OgrenciId,
            RaporId = dto.RaporId
        };

        _context.DanismanGeriBildirimleri.Add(yeni);
        await _context.SaveChangesAsync();

        // Öğrenciye bildirim gönder
        var danisman = await _context.Users.FindAsync(danismanId);
        var danismanAdi = danisman?.AdSoyad ?? "Danışmanınız";
        await _bildirimService.BildirimOlustur(
            dto.OgrenciId,
            "Yeni Geri Bildirim",
            $"{danismanAdi} {rapor.HaftaNo}. hafta raporunuza geri bildirim verdi.",
            "/dashboard/raporlarim");

        return (true, null, await GetByIdAsync(yeni.Id));
    }

    public async Task<GeriBildirimYanitDto?> RaporaBildirimGetirAsync(int raporId)
    {
        var kayit = await _context.DanismanGeriBildirimleri
            .Include(g => g.Danisman)
            .Include(g => g.Rapor)
            .FirstOrDefaultAsync(g => g.RaporId == raporId);

        return kayit == null ? null : MapToDto(kayit);
    }

    public async Task<List<GeriBildirimYanitDto>> OgrenciBildirimleriniGetirAsync(
        string ogrenciId, string danismanId)
    {
        var basvuruVarMi = await _context.ProjeBasvurulari
            .AnyAsync(b => b.OgrenciId == ogrenciId
                        && b.DanismanId == danismanId
                        && b.Durum == BasvuruDurumu.Onaylandi);

        if (!basvuruVarMi) return [];

        var liste = await _context.DanismanGeriBildirimleri
            .Include(g => g.Danisman)
            .Include(g => g.Rapor)
            .Where(g => g.OgrenciId == ogrenciId)
            .OrderBy(g => g.Rapor.HaftaNo)
            .ToListAsync();

        return liste.Select(MapToDto).ToList();
    }

    private async Task<GeriBildirimYanitDto> GetByIdAsync(int id)
    {
        var g = await _context.DanismanGeriBildirimleri
            .Include(x => x.Danisman)
            .Include(x => x.Rapor)
            .FirstAsync(x => x.Id == id);
        return MapToDto(g);
    }

    private static string DurumMetni(GeriBildirimDurumu d) => d switch
    {
        GeriBildirimDurumu.Yeterli        => "Yeterli",
        GeriBildirimDurumu.Eksik          => "Eksik",
        GeriBildirimDurumu.RevizeEdilmeli => "Revize Edilmeli",
        _ => "—"
    };

    private static GeriBildirimYanitDto MapToDto(DanismanGeriBildirimi g) => new()
    {
        Id = g.Id,
        Not = g.Not,
        Durum = g.Durum,
        DurumMetni = DurumMetni(g.Durum),
        OlusturulmaTarihi = g.OlusturulmaTarihi,
        GuncellemeTarihi = g.GuncellemeTarihi,
        DanismanId = g.DanismanId,
        DanismanAdi = g.Danisman?.AdSoyad ?? g.Danisman?.Email ?? string.Empty,
        OgrenciId = g.OgrenciId,
        RaporId = g.RaporId,
        HaftaNo = g.Rapor?.HaftaNo ?? 0
    };
}
