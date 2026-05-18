using APTYS.Core.DTOs.DanismanDuyuru;
using APTYS.Core.Entities;
using APTYS.Core.Enums;
using APTYS.Core.Interfaces;
using APTYS.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace APTYS.Infrastructure.Services;

public class DanismanDuyuruService : IDanismanDuyuruService
{
    private readonly ApplicationDbContext _context;
    private readonly IBildirimService _bildirimService;

    public DanismanDuyuruService(ApplicationDbContext context, IBildirimService bildirimService)
    {
        _context = context;
        _bildirimService = bildirimService;
    }

    public async Task<(bool basarili, string? hata, DuyuruYanitDto? duyuru)> OlusturAsync(
        string danismanId, DuyuruOlusturDto dto)
    {
        if (string.IsNullOrWhiteSpace(dto.Baslik))
            return (false, "Duyuru başlığı zorunludur.", null);

        if (string.IsNullOrWhiteSpace(dto.Icerik))
            return (false, "Duyuru içeriği zorunludur.", null);

        var duyuru = new DanismanDuyurusu
        {
            Baslik = dto.Baslik.Trim(),
            Icerik = dto.Icerik.Trim(),
            DanismanId = danismanId,
            OlusturulmaTarihi = DateTime.UtcNow
        };

        _context.Set<DanismanDuyurusu>().Add(duyuru);
        await _context.SaveChangesAsync();

        await _context.Entry(duyuru).Reference(d => d.Danisman).LoadAsync();

        var ogrenciIdler = await _context.ProjeBasvurulari
            .Where(b => b.DanismanId == danismanId && b.Durum == BasvuruDurumu.Onaylandi)
            .Select(b => b.OgrenciId)
            .Distinct()
            .ToListAsync();

        foreach (var ogrenciId in ogrenciIdler)
        {
            await _bildirimService.BildirimOlustur(
                ogrenciId,
                $"Duyuru: {duyuru.Baslik}",
                "Danışmanınız yeni bir duyuru paylaştı.",
                "/dashboard");
        }

        return (true, null, MapToDto(duyuru));
    }

    public async Task<List<DuyuruYanitDto>> DanismanDuyurulariniGetirAsync(string danismanId)
    {
        var liste = await _context.Set<DanismanDuyurusu>()
            .Include(d => d.Danisman)
            .Where(d => d.DanismanId == danismanId)
            .OrderByDescending(d => d.OlusturulmaTarihi)
            .Take(20)
            .ToListAsync();

        return liste.Select(MapToDto).ToList();
    }

    public async Task<List<DuyuruYanitDto>> OgrencininDuyurulariniGetirAsync(string ogrenciId)
    {
        var danismanIdler = await _context.ProjeBasvurulari
            .Where(b => b.OgrenciId == ogrenciId && b.Durum == BasvuruDurumu.Onaylandi)
            .Select(b => b.DanismanId)
            .Distinct()
            .ToListAsync();

        if (danismanIdler.Count == 0) return [];

        var liste = await _context.Set<DanismanDuyurusu>()
            .Include(d => d.Danisman)
            .Where(d => danismanIdler.Contains(d.DanismanId))
            .OrderByDescending(d => d.OlusturulmaTarihi)
            .Take(20)
            .ToListAsync();

        return liste.Select(MapToDto).ToList();
    }

    private static DuyuruYanitDto MapToDto(DanismanDuyurusu d) => new()
    {
        Id = d.Id,
        Baslik = d.Baslik,
        Icerik = d.Icerik,
        OlusturulmaTarihi = d.OlusturulmaTarihi,
        GuncellemeTarihi = d.GuncellemeTarihi,
        DanismanId = d.DanismanId,
        DanismanAdi = d.Danisman?.AdSoyad ?? d.Danisman?.Email ?? string.Empty
    };
}
