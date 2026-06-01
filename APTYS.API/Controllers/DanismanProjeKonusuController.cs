using APTYS.Core.DTOs.DanismanProjeKonusu;
using APTYS.Core.Entities;
using APTYS.Infrastructure.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace APTYS.API.Controllers;

[Route("api/[controller]")]
[ApiController]
[Authorize]
public class DanismanProjeKonusuController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public DanismanProjeKonusuController(ApplicationDbContext context)
    {
        _context = context;
    }

    [HttpGet("danisman/{danismanId}")]
    public async Task<IActionResult> DanismanKonulariniGetir(string danismanId)
    {
        var konular = await _context.DanismanProjeKonulari
            .Include(k => k.Danisman)
            .Where(k => k.DanismanId == danismanId && k.AktifMi)
            .Select(k => new DanismanProjeKonusuYanitDto
            {
                Id = k.Id,
                Baslik = k.Baslik,
                Aciklama = k.Aciklama,
                AktifMi = k.AktifMi,
                DanismanId = k.DanismanId,
                DanismanAdi = k.Danisman.AdSoyad ?? k.Danisman.Email ?? string.Empty
            })
            .ToListAsync();

        return Ok(konular);
    }

    [HttpGet("benim")]
    [Authorize(Roles = "Advisor")]
    public async Task<IActionResult> KendiKonularimiGetir()
    {
        var danismanId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(danismanId)) return Unauthorized();

        var konular = await _context.DanismanProjeKonulari
            .Include(k => k.Danisman)
            .Where(k => k.DanismanId == danismanId)
            .Select(k => new DanismanProjeKonusuYanitDto
            {
                Id = k.Id,
                Baslik = k.Baslik,
                Aciklama = k.Aciklama,
                AktifMi = k.AktifMi,
                DanismanId = k.DanismanId,
                DanismanAdi = k.Danisman.AdSoyad ?? k.Danisman.Email ?? string.Empty
            })
            .ToListAsync();

        return Ok(konular);
    }

    [HttpPost]
    [Authorize(Roles = "Advisor")]
    public async Task<IActionResult> Olustur([FromBody] DanismanProjeKonusuOlusturDto dto)
    {
        if (!ModelState.IsValid) return BadRequest(ModelState);

        var danismanId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(danismanId)) return Unauthorized();

        var konu = new DanismanProjeKonusu
        {
            Baslik = dto.Baslik,
            Aciklama = dto.Aciklama,
            DanismanId = danismanId,
            AktifMi = true
        };

        _context.DanismanProjeKonulari.Add(konu);
        await _context.SaveChangesAsync();

        var dbDanisman = await _context.Users.FindAsync(danismanId);

        return CreatedAtAction(nameof(DanismanKonulariniGetir), new { danismanId = danismanId }, new DanismanProjeKonusuYanitDto
        {
            Id = konu.Id,
            Baslik = konu.Baslik,
            Aciklama = konu.Aciklama,
            AktifMi = konu.AktifMi,
            DanismanId = konu.DanismanId,
            DanismanAdi = dbDanisman?.AdSoyad ?? dbDanisman?.Email ?? string.Empty
        });
    }

    [HttpDelete("{id}")]
    [Authorize(Roles = "Advisor")]
    public async Task<IActionResult> Sil(int id)
    {
        var danismanId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(danismanId)) return Unauthorized();

        var konu = await _context.DanismanProjeKonulari.FirstOrDefaultAsync(k => k.Id == id && k.DanismanId == danismanId);
        if (konu == null) return NotFound(new { message = "Konu bulunamadı veya yetkiniz yok." });

        _context.DanismanProjeKonulari.Remove(konu);
        await _context.SaveChangesAsync();

        return Ok(new { message = "Konu başarıyla silindi." });
    }
}
