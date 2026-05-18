using APTYS.Core.DTOs.Bildirim;
using APTYS.Core.Entities;
using APTYS.Core.Interfaces;
using APTYS.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace APTYS.Infrastructure.Services;

public class BildirimService : IBildirimService
{
    private readonly ApplicationDbContext _context;

    public BildirimService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<List<BildirimYanitDto>> KullaniciBildirimleriniGetir(string kullaniciId)
    {
        return await _context.Bildirimler
            .Where(b => b.KullaniciId == kullaniciId)
            .OrderByDescending(b => b.OlusturmaTarihi)
            .Take(50)
            .Select(b => new BildirimYanitDto
            {
                Id = b.Id,
                Baslik = b.Baslik,
                Mesaj = b.Mesaj,
                BaglantiUrl = b.BaglantiUrl,
                Okundu = b.Okundu,
                OlusturmaTarihi = b.OlusturmaTarihi
            })
            .ToListAsync();
    }

    public async Task<int> OkunmamisSayisi(string kullaniciId)
    {
        return await _context.Bildirimler
            .CountAsync(b => b.KullaniciId == kullaniciId && !b.Okundu);
    }

    public async Task OkunduIsaretle(int bildirimId, string kullaniciId)
    {
        var bildirim = await _context.Bildirimler
            .FirstOrDefaultAsync(b => b.Id == bildirimId && b.KullaniciId == kullaniciId);

        if (bildirim != null)
        {
            bildirim.Okundu = true;
            await _context.SaveChangesAsync();
        }
    }

    public async Task TumunuOkunduIsaretle(string kullaniciId)
    {
        await _context.Bildirimler
            .Where(b => b.KullaniciId == kullaniciId && !b.Okundu)
            .ExecuteUpdateAsync(s => s.SetProperty(b => b.Okundu, true));
    }

    public async Task BildirimOlustur(string kullaniciId, string baslik, string mesaj, string? baglantiUrl = null)
    {
        var bildirim = new Bildirim
        {
            KullaniciId = kullaniciId,
            Baslik = baslik,
            Mesaj = mesaj,
            BaglantiUrl = baglantiUrl,
            OlusturmaTarihi = DateTime.UtcNow
        };

        _context.Bildirimler.Add(bildirim);
        await _context.SaveChangesAsync();
    }
}
