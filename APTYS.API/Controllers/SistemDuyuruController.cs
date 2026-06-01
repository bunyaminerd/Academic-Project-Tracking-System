using APTYS.Core.Entities;
using APTYS.Infrastructure.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace APTYS.API.Controllers;

[Route("api/[controller]")]
[ApiController]
public class SistemDuyuruController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public SistemDuyuruController(ApplicationDbContext context)
    {
        _context = context;
    }

    [HttpGet("aktif")]
    [Authorize]
    public async Task<IActionResult> GetAktifDuyurular()
    {
        var duyurular = await _context.SistemDuyurular
            .Where(d => d.AktifMi)
            .OrderByDescending(d => d.OlusturulmaTarihi)
            .Select(d => new
            {
                Id = d.Id,
                Baslik = d.Baslik,
                Mesaj = d.Mesaj,
                OlusturulmaTarihi = d.OlusturulmaTarihi
            })
            .ToListAsync();

        return Ok(duyurular);
    }

    [HttpGet]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> GetAll()
    {
        var duyurular = await _context.SistemDuyurular
            .OrderByDescending(d => d.OlusturulmaTarihi)
            .ToListAsync();
        return Ok(duyurular);
    }

    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Olustur([FromBody] SistemDuyuru dto)
    {
        if (string.IsNullOrWhiteSpace(dto.Baslik) || string.IsNullOrWhiteSpace(dto.Mesaj))
            return BadRequest(new { message = "Başlık ve mesaj zorunludur." });

        dto.OlusturulmaTarihi = DateTime.UtcNow;
        dto.AktifMi = true;

        _context.SistemDuyurular.Add(dto);
        await _context.SaveChangesAsync();

        return Ok(dto);
    }

    [HttpPut("{id}/durum")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> ToggleDurum(int id)
    {
        var duyuru = await _context.SistemDuyurular.FindAsync(id);
        if (duyuru == null) return NotFound(new { message = "Duyuru bulunamadı." });

        duyuru.AktifMi = !duyuru.AktifMi;
        await _context.SaveChangesAsync();

        return Ok(new { message = "Durum güncellendi." });
    }

    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Sil(int id)
    {
        var duyuru = await _context.SistemDuyurular.FindAsync(id);
        if (duyuru == null) return NotFound(new { message = "Duyuru bulunamadı." });

        _context.SistemDuyurular.Remove(duyuru);
        await _context.SaveChangesAsync();

        return Ok(new { message = "Duyuru silindi." });
    }
}
