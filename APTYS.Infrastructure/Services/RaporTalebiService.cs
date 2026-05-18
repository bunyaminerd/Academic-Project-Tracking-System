using APTYS.Core.DTOs.RaporTalebi;
using APTYS.Core.Entities;
using APTYS.Core.Enums;
using APTYS.Core.Interfaces;
using APTYS.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace APTYS.Infrastructure.Services;

public class RaporTalebiService : IRaporTalebiService
{
    private readonly ApplicationDbContext _context;
    private readonly IBildirimService _bildirimService;

    public RaporTalebiService(ApplicationDbContext context, IBildirimService bildirimService)
    {
        _context = context;
        _bildirimService = bildirimService;
    }

    public async Task<(bool basarili, string? hata, TalepYanitDto? talep)> OlusturAsync(
        string danismanId, TalepOlusturDto dto)
    {
        var onayliBasvuru = await _context.ProjeBasvurulari
            .FirstOrDefaultAsync(b =>
                b.OgrenciId == dto.OgrenciId &&
                b.DanismanId == danismanId &&
                b.Durum == BasvuruDurumu.Onaylandi);

        if (onayliBasvuru == null)
            return (false, "Bu öğrenci için onaylı bir proje başvurunuz bulunamadı.", null);

        // Aynı hafta için zaten bekleyen talep varsa tekrar oluşturma
        if (dto.HaftaNo.HasValue)
        {
            var mevcutTalep = await _context.RaporTalepleri
                .AnyAsync(t =>
                    t.DanismanId == danismanId &&
                    t.OgrenciId == dto.OgrenciId &&
                    t.HaftaNo == dto.HaftaNo &&
                    t.Durum == TalepDurumu.Beklemede);

            if (mevcutTalep)
                return (false, $"Hafta {dto.HaftaNo} için zaten bekleyen bir talebiniz bulunuyor.", null);
        }

        var yeniTalep = new RaporTalebi
        {
            Mesaj = dto.Mesaj,
            HaftaNo = dto.HaftaNo,
            Durum = TalepDurumu.Beklemede,
            OlusturulmaTarihi = DateTime.UtcNow,
            DanismanId = danismanId,
            OgrenciId = dto.OgrenciId,
            BasvuruId = onayliBasvuru.Id
        };

        _context.RaporTalepleri.Add(yeniTalep);
        await _context.SaveChangesAsync();

        await _context.Entry(yeniTalep).Reference(t => t.Danisman).LoadAsync();
        await _context.Entry(yeniTalep).Reference(t => t.Ogrenci).LoadAsync();
        await _context.Entry(yeniTalep).Reference(t => t.Basvuru).LoadAsync();

        // Öğrenciye bildirim gönder
        var danismanAdi = yeniTalep.Danisman?.AdSoyad ?? "Danışmanınız";
        var haftaMetni = dto.HaftaNo.HasValue ? $" ({dto.HaftaNo}. hafta)" : "";
        await _bildirimService.BildirimOlustur(
            dto.OgrenciId,
            "Rapor Talebi",
            $"{danismanAdi} sizden rapor talep etti{haftaMetni}.",
            "/dashboard/raporlarim");

        return (true, null, MapToDto(yeniTalep));
    }

    public async Task<List<TalepYanitDto>> OgrencininBekleyenleriniGetirAsync(string ogrenciId)
    {
        var liste = await _context.RaporTalepleri
            .Include(t => t.Danisman)
            .Include(t => t.Ogrenci)
            .Include(t => t.Basvuru)
            .Where(t => t.OgrenciId == ogrenciId && t.Durum == TalepDurumu.Beklemede)
            .OrderByDescending(t => t.OlusturulmaTarihi)
            .ToListAsync();

        return liste.Select(MapToDto).ToList();
    }

    public async Task<List<TalepYanitDto>> DanismanTalepleriGetirAsync(string danismanId, string ogrenciId)
    {
        var liste = await _context.RaporTalepleri
            .Include(t => t.Danisman)
            .Include(t => t.Ogrenci)
            .Include(t => t.Basvuru)
            .Where(t => t.DanismanId == danismanId && t.OgrenciId == ogrenciId)
            .OrderByDescending(t => t.OlusturulmaTarihi)
            .ToListAsync();

        return liste.Select(MapToDto).ToList();
    }

    public async Task KarsilandiOlarakIsaretle(string ogrenciId, int haftaNo)
    {
        var bekleyenTalepler = await _context.RaporTalepleri
            .Where(t =>
                t.OgrenciId == ogrenciId &&
                t.HaftaNo == haftaNo &&
                t.Durum == TalepDurumu.Beklemede)
            .ToListAsync();

        foreach (var talep in bekleyenTalepler)
        {
            talep.Durum = TalepDurumu.Karsilandi;
            talep.KarsilanmaTarihi = DateTime.UtcNow;
        }

        // Hafta no belirtilmemiş genel talepleri de kapat
        var genelTalepler = await _context.RaporTalepleri
            .Where(t =>
                t.OgrenciId == ogrenciId &&
                t.HaftaNo == null &&
                t.Durum == TalepDurumu.Beklemede)
            .ToListAsync();

        foreach (var talep in genelTalepler)
        {
            talep.Durum = TalepDurumu.Karsilandi;
            talep.KarsilanmaTarihi = DateTime.UtcNow;
        }

        if (bekleyenTalepler.Count > 0 || genelTalepler.Count > 0)
            await _context.SaveChangesAsync();
    }

    private static TalepYanitDto MapToDto(RaporTalebi t) => new()
    {
        Id = t.Id,
        Mesaj = t.Mesaj,
        HaftaNo = t.HaftaNo,
        Durum = t.Durum,
        OlusturulmaTarihi = t.OlusturulmaTarihi,
        KarsilanmaTarihi = t.KarsilanmaTarihi,
        DanismanId = t.DanismanId,
        DanismanAdi = t.Danisman?.AdSoyad ?? t.Danisman?.Email ?? string.Empty,
        OgrenciId = t.OgrenciId,
        OgrenciAdi = t.Ogrenci?.AdSoyad ?? t.Ogrenci?.Email ?? string.Empty,
        BasvuruId = t.BasvuruId,
        ProjeAdi = t.Basvuru?.ProjeAdi ?? string.Empty
    };
}
