using APTYS.Core.Entities;
using APTYS.Core.Enums;
using APTYS.Infrastructure.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace APTYS.API.Controllers;

[Route("api/[controller]")]
[ApiController]
[Authorize]
public class ProjeNotuController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public ProjeNotuController(ApplicationDbContext context)
    {
        _context = context;
    }

    /// <summary>
    /// Bir öğrencinin tüm notlarını getirir.
    /// Öğrenci kendi notlarını, danışman ise kendi onaylı öğrencisinin notlarını görebilir.
    /// </summary>
    [HttpGet("{ogrenciId}")]
    public async Task<IActionResult> NotlariGetir(string ogrenciId)
    {
        var kullaniciId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
        var rol = User.FindFirstValue(ClaimTypes.Role);

        // Yetki kontrolü
        if (rol == "Student" && kullaniciId != ogrenciId)
            return Forbid();

        if (rol == "Advisor")
        {
            var iliskiVar = await _context.ProjeBasvurulari.AnyAsync(b =>
                b.DanismanId == kullaniciId &&
                b.OgrenciId == ogrenciId &&
                b.Durum == BasvuruDurumu.Onaylandi);
            if (!iliskiVar) return Forbid();
        }

        var notlar = await _context.ProjeNotlari
            .Include(n => n.Yazan)
            .Where(n => n.OgrenciId == ogrenciId)
            .OrderByDescending(n => n.OlusturulmaTarihi)
            .Select(n => new
            {
                id = n.Id,
                icerik = n.Icerik,
                yazanId = n.YazanId,
                yazanAdi = n.Yazan!.AdSoyad ?? n.Yazan.Email,
                olusturulmaTarihi = n.OlusturulmaTarihi,
                benimMi = n.YazanId == kullaniciId
            })
            .ToListAsync();

        return Ok(notlar);
    }

    /// <summary>Not ekle. Öğrenci kendi not defterine, danışman ise onaylı öğrencisine not ekler.</summary>
    [HttpPost("{ogrenciId}")]
    public async Task<IActionResult> NotEkle(string ogrenciId, [FromBody] ProjeNotuEkleDto dto)
    {
        if (string.IsNullOrWhiteSpace(dto.Icerik))
            return BadRequest(new { message = "Not içeriği boş olamaz." });

        var kullaniciId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;
        var rol = User.FindFirstValue(ClaimTypes.Role);

        if (rol == "Student" && kullaniciId != ogrenciId)
            return Forbid();

        if (rol == "Advisor")
        {
            var iliskiVar = await _context.ProjeBasvurulari.AnyAsync(b =>
                b.DanismanId == kullaniciId &&
                b.OgrenciId == ogrenciId &&
                b.Durum == BasvuruDurumu.Onaylandi);
            if (!iliskiVar) return Forbid();
        }

        var not = new ProjeNotu
        {
            OgrenciId = ogrenciId,
            YazanId = kullaniciId,
            Icerik = dto.Icerik.Trim(),
            OlusturulmaTarihi = DateTime.UtcNow
        };

        _context.ProjeNotlari.Add(not);
        await _context.SaveChangesAsync();

        var yazan = await _context.Users.FindAsync(kullaniciId);

        return Ok(new
        {
            id = not.Id,
            icerik = not.Icerik,
            yazanId = not.YazanId,
            yazanAdi = yazan?.AdSoyad ?? yazan?.Email,
            olusturulmaTarihi = not.OlusturulmaTarihi,
            benimMi = true
        });
    }

    /// <summary>Sadece notu yazan silebilir.</summary>
    [HttpDelete("{id}")]
    public async Task<IActionResult> NotSil(int id)
    {
        var kullaniciId = User.FindFirstValue(ClaimTypes.NameIdentifier)!;

        var not = await _context.ProjeNotlari.FindAsync(id);
        if (not == null) return NotFound(new { message = "Not bulunamadı." });
        if (not.YazanId != kullaniciId)
            return Forbid();

        _context.ProjeNotlari.Remove(not);
        await _context.SaveChangesAsync();

        return Ok(new { message = "Not silindi." });
    }
}

public record ProjeNotuEkleDto(string Icerik);
