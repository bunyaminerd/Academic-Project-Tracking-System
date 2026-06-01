using APTYS.Core.DTOs.Basvuru;
using APTYS.Core.Enums;
using APTYS.Core.Interfaces;
using APTYS.Infrastructure.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace APTYS.API.Controllers;

[Route("api/[controller]")]
[ApiController]
[Authorize]
public class BasvuruController : ControllerBase
{
    private readonly IBasvuruService _basvuruService;
    private readonly ApplicationDbContext _context;

    public BasvuruController(IBasvuruService basvuruService, ApplicationDbContext context)
    {
        _basvuruService = basvuruService;
        _context = context;
    }

    [HttpPost]
    [Authorize(Roles = "Student")]
    public async Task<IActionResult> Olustur([FromBody] BasvuruOlusturDto dto)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        var ogrenciId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(ogrenciId))
            return Unauthorized();

        try
        {
            var sonuc = await _basvuruService.OlusturAsync(ogrenciId, dto);
            return CreatedAtAction(nameof(OgrenciBasvurulari), new { }, sonuc);
        }
        catch (InvalidOperationException ex)
        {
            return StatusCode(403, new { message = ex.Message });
        }
    }

    [HttpGet("benim")]
    [Authorize(Roles = "Student")]
    public async Task<IActionResult> OgrenciBasvurulari()
    {
        var ogrenciId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(ogrenciId))
            return Unauthorized();

        var liste = await _basvuruService.OgrenciBasvurulariniGetirAsync(ogrenciId);
        return Ok(liste);
    }

    [HttpGet("gelen")]
    [Authorize(Roles = "Advisor")]
    public async Task<IActionResult> DanismanBasvurulari()
    {
        var danismanId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(danismanId))
            return Unauthorized();

        var liste = await _basvuruService.DanismanBasvurulariniGetirAsync(danismanId);
        return Ok(liste);
    }

    [HttpPut("{id}/durum")]
    [Authorize(Roles = "Advisor")]
    public async Task<IActionResult> DurumGuncelle(int id, [FromBody] BasvuruDurumGuncelleDto dto)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        var danismanId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(danismanId))
            return Unauthorized();

        var sonuc = await _basvuruService.DurumGuncelleAsync(id, danismanId, dto);
        if (sonuc == null)
            return NotFound(new { message = "Başvuru bulunamadı veya bu işlem için yetkiniz yok." });

        return Ok(sonuc);
    }

    /// <summary>
    /// Danışmanın onayladığı öğrencilerin listesini döner (Modül 3 için)
    /// </summary>
    [HttpGet("ogrencilerim")]
    [Authorize(Roles = "Advisor")]
    public async Task<IActionResult> OnayliOgrencileriGetir()
    {
        var danismanId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(danismanId)) return Unauthorized();

        var ogrenciler = await _context.ProjeBasvurulari
            .Include(b => b.Ogrenci)
            .Where(b => b.DanismanId == danismanId && b.Durum == BasvuruDurumu.Onaylandi)
            .Select(b => new
            {
                ogrenciId = b.OgrenciId,
                adSoyad = b.Ogrenci.AdSoyad,
                email = b.Ogrenci.Email,
                projeAdi = b.ProjeAdi,
                basvuruId = b.Id,
                onayTarihi = b.GuncellemeTarihi
            })
            .Distinct()
            .ToListAsync();

        return Ok(ogrenciler);
    }
}
