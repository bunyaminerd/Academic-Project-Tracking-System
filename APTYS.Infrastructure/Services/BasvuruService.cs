using APTYS.Core.DTOs.Basvuru;
using APTYS.Core.Entities;
using APTYS.Core.Enums;
using APTYS.Core.Interfaces;
using APTYS.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace APTYS.Infrastructure.Services;

public class BasvuruService : IBasvuruService
{
    private readonly ApplicationDbContext _context;
    private readonly IBildirimService _bildirimService;
    private readonly IEpostaService _epostaService;

    public BasvuruService(ApplicationDbContext context, IBildirimService bildirimService, IEpostaService epostaService)
    {
        _context = context;
        _bildirimService = bildirimService;
        _epostaService = epostaService;
    }

    public async Task<BasvuruYanitDto> OlusturAsync(string ogrenciId, BasvuruOlusturDto dto)
    {
        // Tercih dönemi aktif mi kontrol et
        var tercihAyar = await _context.SistemAyarlari
            .FirstOrDefaultAsync(s => s.Anahtar == "TercihSureciAktifMi");
        if (tercihAyar == null || tercihAyar.Deger != "true")
        {
            throw new InvalidOperationException("Tercih dönemi şu anda aktif değil. Başvuru yapılamaz.");
        }

        string projeAdi = dto.ProjeAdi ?? string.Empty;
        string aciklama = dto.Aciklama ?? string.Empty;

        if (dto.DanismanProjeKonusuId.HasValue)
        {
            var konu = await _context.DanismanProjeKonulari.FindAsync(dto.DanismanProjeKonusuId.Value);
            if (konu != null)
            {
                projeAdi = konu.Baslik;
                aciklama = konu.Aciklama;
            }
        }

        var basvuru = new ProjeBasvurusu
        {
            ProjeAdi = projeAdi,
            Aciklama = aciklama,
            DanismanId = dto.DanismanId,
            OgrenciId = ogrenciId,
            DanismanProjeKonusuId = dto.DanismanProjeKonusuId,
            TercihSirasi = dto.TercihSirasi,
            Durum = BasvuruDurumu.Beklemede,
            OlusturulmaTarihi = DateTime.UtcNow
        };

        _context.ProjeBasvurulari.Add(basvuru);
        await _context.SaveChangesAsync();

        // Danışmana bildirim ve e-posta gönder
        var ogrenci = await _context.Users.FindAsync(ogrenciId);
        var danisman = await _context.Users.FindAsync(dto.DanismanId);
        var ogrenciAdi = ogrenci?.AdSoyad ?? "Bir öğrenci";

        await _bildirimService.BildirimOlustur(
            dto.DanismanId,
            "Yeni Proje Başvurusu",
            $"{ogrenciAdi} yeni bir proje başvurusu gönderdi: {dto.ProjeAdi}",
            "/dashboard/gelen-basvurular");

        if (danisman?.Email != null)
        {
            await _epostaService.GonderAsync(
                danisman.Email,
                "APTYS — Yeni Proje Başvurusu",
                $"<p>Sayın {danisman.AdSoyad},</p><p><strong>{ogrenciAdi}</strong> yeni bir proje başvurusu gönderdi: <strong>{dto.ProjeAdi}</strong></p><p>Değerlendirmek için APTYS sistemine giriş yapın.</p>");
        }

        return await GetByIdAsync(basvuru.Id);
    }

    public async Task<List<BasvuruYanitDto>> OgrenciBasvurulariniGetirAsync(string ogrenciId)
    {
        var liste = await _context.ProjeBasvurulari
            .Include(b => b.Ogrenci)
            .Include(b => b.Danisman)
            .Include(b => b.DanismanProjeKonusu)
            .Where(b => b.OgrenciId == ogrenciId)
            .OrderByDescending(b => b.OlusturulmaTarihi)
            .ToListAsync();

        return liste.Select(MapToDto).ToList();
    }

    public async Task<List<BasvuruYanitDto>> DanismanBasvurulariniGetirAsync(string danismanId)
    {
        var liste = await _context.ProjeBasvurulari
            .Include(b => b.Ogrenci)
            .Include(b => b.Danisman)
            .Include(b => b.DanismanProjeKonusu)
            .Where(b => b.DanismanId == danismanId)
            .OrderByDescending(b => b.OlusturulmaTarihi)
            .ToListAsync();

        return liste.Select(MapToDto).ToList();
    }

    public async Task<BasvuruYanitDto?> DurumGuncelleAsync(int id, string danismanId, BasvuruDurumGuncelleDto dto)
    {
        var basvuru = await _context.ProjeBasvurulari
            .Include(b => b.Ogrenci)
            .Include(b => b.Danisman)
            .FirstOrDefaultAsync(b => b.Id == id && b.DanismanId == danismanId);

        if (basvuru == null) return null;

        basvuru.Durum = dto.Durum;
        basvuru.DanismanNotu = dto.DanismanNotu;
        basvuru.GuncellemeTarihi = DateTime.UtcNow;

        await _context.SaveChangesAsync();

        // Öğrenciye bildirim ve e-posta gönder
        var durumMetni = dto.Durum == Core.Enums.BasvuruDurumu.Onaylandi ? "onaylandı ✓" : "reddedildi ✗";
        await _bildirimService.BildirimOlustur(
            basvuru.OgrenciId,
            "Başvuru Durumu Güncellendi",
            $"'{basvuru.ProjeAdi}' başvurunuz {durumMetni}.",
            "/dashboard/basvurularim");

        if (basvuru.Ogrenci?.Email != null)
        {
            await _epostaService.GonderAsync(
                basvuru.Ogrenci.Email,
                $"APTYS — Başvurunuz {durumMetni}",
                $"<p>Sayın {basvuru.Ogrenci.AdSoyad},</p><p><strong>{basvuru.ProjeAdi}</strong> başvurunuz {durumMetni}.</p>{(string.IsNullOrEmpty(dto.DanismanNotu) ? "" : $"<p>Danışman notu: {dto.DanismanNotu}</p>")}<p>Detaylar için APTYS sistemine giriş yapın.</p>");
        }

        return MapToDto(basvuru);
    }

    private async Task<BasvuruYanitDto> GetByIdAsync(int id)
    {
        var b = await _context.ProjeBasvurulari
            .Include(x => x.Ogrenci)
            .Include(x => x.Danisman)
            .Include(x => x.DanismanProjeKonusu)
            .FirstAsync(x => x.Id == id);
        return MapToDto(b);
    }

    private static BasvuruYanitDto MapToDto(ProjeBasvurusu b) => new()
    {
        Id = b.Id,
        ProjeAdi = b.ProjeAdi,
        Aciklama = b.Aciklama,
        Durum = b.Durum,
        DanismanNotu = b.DanismanNotu,
        OlusturulmaTarihi = b.OlusturulmaTarihi,
        GuncellemeTarihi = b.GuncellemeTarihi,
        OgrenciId = b.OgrenciId,
        OgrenciAdi = b.Ogrenci?.AdSoyad ?? b.Ogrenci?.Email ?? string.Empty,
        DanismanId = b.DanismanId,
        DanismanAdi = b.Danisman?.AdSoyad ?? b.Danisman?.Email ?? string.Empty,
        DanismanProjeKonusuId = b.DanismanProjeKonusuId,
        DanismanProjeKonusuBaslik = b.DanismanProjeKonusu?.Baslik,
        TercihSirasi = b.TercihSirasi
    };
}
