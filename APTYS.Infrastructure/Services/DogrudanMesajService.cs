using APTYS.Core.DTOs.Mesaj;
using APTYS.Core.Entities;
using APTYS.Core.Enums;
using APTYS.Core.Interfaces;
using APTYS.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace APTYS.Infrastructure.Services;

public class DogrudanMesajService : IDogrudanMesajService
{
    private static readonly TimeSpan GeriDonusumSuresi = TimeSpan.FromDays(3);
    private readonly ApplicationDbContext _context;
    private readonly IBildirimService _bildirimService;

    public DogrudanMesajService(ApplicationDbContext context, IBildirimService bildirimService)
    {
        _context = context;
        _bildirimService = bildirimService;
    }

    public async Task<List<MesajKisiDto>> KisileriGetirAsync(string kullaniciId, string rol)
    {
        if (rol == "Student")
        {
            var danismanlar = await _context.ProjeBasvurulari
                .Include(b => b.Danisman)
                .Where(b => b.OgrenciId == kullaniciId && b.Durum == BasvuruDurumu.Onaylandi)
                .Select(b => new
                {
                    b.DanismanId,
                    DanismanAdi = b.Danisman.AdSoyad,
                    DanismanEmail = b.Danisman.Email,
                    b.Id,
                    b.ProjeAdi
                })
                .ToListAsync();

            return danismanlar.Select(d => new MesajKisiDto
            {
                KullaniciId = d.DanismanId,
                AdSoyad = d.DanismanAdi,
                Email = d.DanismanEmail ?? string.Empty,
                BasvuruId = d.Id,
                ProjeAdi = d.ProjeAdi,
                OkunmamisSayisi = _context.DogrudanMesajlar.Count(m =>
                    m.GonderenId == d.DanismanId &&
                    m.AliciId == kullaniciId &&
                    !m.AliciSilindi &&
                    !m.Okundu)
            }).ToList();
        }

        if (rol == "Advisor")
        {
            var ogrenciler = await _context.ProjeBasvurulari
                .Include(b => b.Ogrenci)
                .Where(b => b.DanismanId == kullaniciId && b.Durum == BasvuruDurumu.Onaylandi)
                .Select(b => new
                {
                    b.OgrenciId,
                    OgrenciAdi = b.Ogrenci.AdSoyad,
                    OgrenciEmail = b.Ogrenci.Email,
                    b.Id,
                    b.ProjeAdi
                })
                .ToListAsync();

            return ogrenciler.Select(o => new MesajKisiDto
            {
                KullaniciId = o.OgrenciId,
                AdSoyad = o.OgrenciAdi,
                Email = o.OgrenciEmail ?? string.Empty,
                BasvuruId = o.Id,
                ProjeAdi = o.ProjeAdi,
                OkunmamisSayisi = _context.DogrudanMesajlar.Count(m =>
                    m.GonderenId == o.OgrenciId &&
                    m.AliciId == kullaniciId &&
                    !m.AliciSilindi &&
                    !m.Okundu)
            }).ToList();
        }

        return [];
    }

    public async Task<List<MesajYanitDto>> GelenKutusuGetirAsync(string kullaniciId, string rol)
    {
        if (rol is not ("Student" or "Advisor")) return [];

        var mesajlar = await _context.DogrudanMesajlar
            .Include(m => m.Gonderen)
            .Include(m => m.Alici)
            .Where(m => m.AliciId == kullaniciId && !m.AliciSilindi)
            .OrderByDescending(m => m.OlusturulmaTarihi)
            .Take(200)
            .ToListAsync();

        return mesajlar.Select(MapToDto).ToList();
    }

    public async Task<List<MesajYanitDto>> GonderilenKutusuGetirAsync(string kullaniciId, string rol)
    {
        if (rol is not ("Student" or "Advisor")) return [];

        var mesajlar = await _context.DogrudanMesajlar
            .Include(m => m.Gonderen)
            .Include(m => m.Alici)
            .Where(m => m.GonderenId == kullaniciId && !m.GonderenSilindi)
            .OrderByDescending(m => m.OlusturulmaTarihi)
            .Take(200)
            .ToListAsync();

        return mesajlar.Select(MapToDto).ToList();
    }

    public async Task<List<MesajYanitDto>> GeriDonusumKutusuGetirAsync(string kullaniciId, string rol)
    {
        if (rol is not ("Student" or "Advisor")) return [];
        var simdi = DateTime.UtcNow;
        var esik = simdi - GeriDonusumSuresi;

        var mesajlar = await _context.DogrudanMesajlar
            .Include(m => m.Gonderen)
            .Include(m => m.Alici)
            .Where(m =>
                (m.GonderenId == kullaniciId && m.GonderenSilindi && m.GonderenSilinmeTarihi != null && m.GonderenSilinmeTarihi >= esik) ||
                (m.AliciId == kullaniciId && m.AliciSilindi && m.AliciSilinmeTarihi != null && m.AliciSilinmeTarihi >= esik))
            .OrderByDescending(m => m.OlusturulmaTarihi)
            .Take(200)
            .ToListAsync();

        return mesajlar.Select(MapToDto).ToList();
    }

    public async Task<(bool basarili, string? hata, List<MesajYanitDto>? mesajlar)> KonusmayiGetirAsync(
        string kullaniciId, string rol, string digerKullaniciId)
    {
        var iliski = await OnayliIliskiGetirAsync(kullaniciId, rol, digerKullaniciId);
        if (iliski == null) return (false, "Bu kullanıcı ile mesajlaşma yetkiniz yok.", null);

        var mesajlar = await _context.DogrudanMesajlar
            .Include(m => m.Gonderen)
            .Include(m => m.Alici)
            .Where(m =>
                (m.GonderenId == kullaniciId && m.AliciId == digerKullaniciId) ||
                (m.GonderenId == digerKullaniciId && m.AliciId == kullaniciId))
            .OrderBy(m => m.OlusturulmaTarihi)
            .ToListAsync();

        return (true, null, mesajlar.Select(MapToDto).ToList());
    }

    public async Task<(bool basarili, string? hata, MesajYanitDto? mesaj)> MesajGonderAsync(
        string kullaniciId, string rol, MesajGonderDto dto)
    {
        var aliciId = dto.AliciId.Trim();
        var konu = dto.Konu.Trim();
        if (string.IsNullOrWhiteSpace(konu))
            return (false, "Konu zorunludur.", null);
        if (string.IsNullOrWhiteSpace(aliciId) || aliciId == kullaniciId)
            return (false, "Geçerli bir alıcı seçiniz.", null);

        var iliski = await OnayliIliskiGetirAsync(kullaniciId, rol, aliciId);
        if (iliski == null) return (false, "Bu kullanıcıya mesaj gönderme yetkiniz yok.", null);

        var mesaj = new DogrudanMesaj
        {
            GonderenId = kullaniciId,
            AliciId = aliciId,
            BasvuruId = iliski.Id,
            Konu = konu,
            Icerik = dto.Icerik.Trim(),
            OlusturulmaTarihi = DateTime.UtcNow,
            Okundu = false
        };

        _context.DogrudanMesajlar.Add(mesaj);
        await _context.SaveChangesAsync();

        var gonderenAdi = rol == "Advisor"
            ? await _context.Users.Where(u => u.Id == kullaniciId).Select(u => u.AdSoyad).FirstOrDefaultAsync()
            : await _context.Users.Where(u => u.Id == kullaniciId).Select(u => u.AdSoyad).FirstOrDefaultAsync();

        await _bildirimService.BildirimOlustur(
            aliciId,
            "Yeni Mesaj",
            $"{gonderenAdi ?? "Kullanıcı"} size yeni bir mesaj gönderdi.",
            "/dashboard/mesajlar");

        var kayit = await _context.DogrudanMesajlar
            .Include(m => m.Gonderen)
            .Include(m => m.Alici)
            .FirstAsync(m => m.Id == mesaj.Id);

        return (true, null, MapToDto(kayit));
    }

    public async Task<(bool basarili, string? hata)> KonusmayiOkunduYapAsync(
        string kullaniciId, string rol, string digerKullaniciId)
    {
        var iliski = await OnayliIliskiGetirAsync(kullaniciId, rol, digerKullaniciId);
        if (iliski == null) return (false, "Bu kullanıcı ile mesajlaşma yetkiniz yok.");

        await _context.DogrudanMesajlar
            .Where(m => m.GonderenId == digerKullaniciId && m.AliciId == kullaniciId && !m.Okundu)
            .ExecuteUpdateAsync(s => s.SetProperty(m => m.Okundu, true));

        return (true, null);
    }

    public async Task<(bool basarili, string? hata)> MesajiOkunduYapAsync(
        string kullaniciId, string rol, int mesajId)
    {
        var mesaj = await _context.DogrudanMesajlar
            .FirstOrDefaultAsync(m => m.Id == mesajId && m.AliciId == kullaniciId);

        if (mesaj == null) return (false, "Mesaj bulunamadı.");

        var iliski = await OnayliIliskiGetirAsync(kullaniciId, rol, mesaj.GonderenId);
        if (iliski == null) return (false, "Bu mesaj için yetkiniz yok.");

        if (!mesaj.Okundu)
        {
            mesaj.Okundu = true;
            await _context.SaveChangesAsync();
        }

        return (true, null);
    }

    public async Task<(bool basarili, string? hata)> MesajiSilAsync(
        string kullaniciId, string rol, int mesajId)
    {
        if (rol is not ("Student" or "Advisor")) return (false, "Bu işlem için yetkiniz yok.");

        var mesaj = await _context.DogrudanMesajlar.FirstOrDefaultAsync(m => m.Id == mesajId);
        if (mesaj == null) return (false, "Mesaj bulunamadı.");

        var simdi = DateTime.UtcNow;
        if (mesaj.GonderenId == kullaniciId)
        {
            mesaj.GonderenSilindi = true;
            mesaj.GonderenSilinmeTarihi = simdi;
        }
        else if (mesaj.AliciId == kullaniciId)
        {
            mesaj.AliciSilindi = true;
            mesaj.AliciSilinmeTarihi = simdi;
        }
        else
        {
            return (false, "Bu mesaj için yetkiniz yok.");
        }

        await _context.SaveChangesAsync();
        return (true, null);
    }

    public async Task<(bool basarili, string? hata)> MesajiGeriYukleAsync(
        string kullaniciId, string rol, int mesajId)
    {
        if (rol is not ("Student" or "Advisor")) return (false, "Bu işlem için yetkiniz yok.");

        var mesaj = await _context.DogrudanMesajlar.FirstOrDefaultAsync(m => m.Id == mesajId);
        if (mesaj == null) return (false, "Mesaj bulunamadı.");

        var simdi = DateTime.UtcNow;
        var esik = simdi - GeriDonusumSuresi;

        if (mesaj.GonderenId == kullaniciId)
        {
            if (!mesaj.GonderenSilindi || mesaj.GonderenSilinmeTarihi == null)
                return (false, "Mesaj zaten aktif durumda.");
            if (mesaj.GonderenSilinmeTarihi < esik)
                return (false, "Mesaj geri yükleme süresi dolmuştur.");

            mesaj.GonderenSilindi = false;
            mesaj.GonderenSilinmeTarihi = null;
        }
        else if (mesaj.AliciId == kullaniciId)
        {
            if (!mesaj.AliciSilindi || mesaj.AliciSilinmeTarihi == null)
                return (false, "Mesaj zaten aktif durumda.");
            if (mesaj.AliciSilinmeTarihi < esik)
                return (false, "Mesaj geri yükleme süresi dolmuştur.");

            mesaj.AliciSilindi = false;
            mesaj.AliciSilinmeTarihi = null;
        }
        else
        {
            return (false, "Bu mesaj için yetkiniz yok.");
        }

        await _context.SaveChangesAsync();
        return (true, null);
    }

    private async Task<ProjeBasvurusu?> OnayliIliskiGetirAsync(string kullaniciId, string rol, string digerKullaniciId)
    {
        if (rol == "Student")
        {
            return await _context.ProjeBasvurulari
                .FirstOrDefaultAsync(b =>
                    b.OgrenciId == kullaniciId &&
                    b.DanismanId == digerKullaniciId &&
                    b.Durum == BasvuruDurumu.Onaylandi);
        }

        if (rol == "Advisor")
        {
            return await _context.ProjeBasvurulari
                .FirstOrDefaultAsync(b =>
                    b.DanismanId == kullaniciId &&
                    b.OgrenciId == digerKullaniciId &&
                    b.Durum == BasvuruDurumu.Onaylandi);
        }

        return null;
    }

    private static MesajYanitDto MapToDto(DogrudanMesaj m) => new()
    {
        Id = m.Id,
        GonderenId = m.GonderenId,
        GonderenAdi = m.Gonderen?.AdSoyad ?? m.Gonderen?.Email ?? string.Empty,
        AliciId = m.AliciId,
        AliciAdi = m.Alici?.AdSoyad ?? m.Alici?.Email ?? string.Empty,
        BasvuruId = m.BasvuruId,
        Konu = m.Konu,
        Icerik = m.Icerik,
        OlusturulmaTarihi = m.OlusturulmaTarihi,
        Okundu = m.Okundu
    };

    public async Task<int> OkunmamisMesajSayisiAsync(string kullaniciId, string rol)
    {
        if (rol is not ("Student" or "Advisor")) return 0;
        return await _context.DogrudanMesajlar
            .CountAsync(m => m.AliciId == kullaniciId && !m.AliciSilindi && !m.Okundu);
    }
}
