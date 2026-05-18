using APTYS.Core.DTOs.Rapor;
using APTYS.Core.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace APTYS.API.Controllers;

[Route("api/[controller]")]
[ApiController]
[Authorize]
public class RaporController : ControllerBase
{
    private readonly IRaporService _raporService;

    public RaporController(IRaporService raporService)
    {
        _raporService = raporService;
    }

    [HttpPost]
    [Authorize(Roles = "Student")]
    public async Task<IActionResult> Olustur([FromBody] RaporOlusturDto dto)
    {
        if (!ModelState.IsValid) return BadRequest(ModelState);

        var ogrenciId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(ogrenciId)) return Unauthorized();

        var (basarili, hata, rapor) = await _raporService.OlusturAsync(ogrenciId, dto);
        if (!basarili) return BadRequest(new { message = hata });

        return CreatedAtAction(nameof(BeniminkileriGetir), new { }, rapor);
    }

    [HttpGet("benim")]
    [Authorize(Roles = "Student")]
    public async Task<IActionResult> BeniminkileriGetir()
    {
        var ogrenciId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(ogrenciId)) return Unauthorized();

        var liste = await _raporService.OgrenciRaporlariniGetirAsync(ogrenciId);
        return Ok(liste);
    }

    [HttpGet("ogrenci/{ogrenciId}")]
    [Authorize(Roles = "Advisor")]
    public async Task<IActionResult> OgrenciRaporlariGetir(string ogrenciId)
    {
        var danismanId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(danismanId)) return Unauthorized();

        var liste = await _raporService.OgrenciRaporlariniDanismanIcinGetirAsync(ogrenciId, danismanId);
        return Ok(liste);
    }

    [HttpPut("{id}")]
    [Authorize(Roles = "Student")]
    public async Task<IActionResult> Guncelle(int id, [FromBody] RaporGuncelleDto dto)
    {
        if (!ModelState.IsValid) return BadRequest(ModelState);

        var ogrenciId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(ogrenciId)) return Unauthorized();

        var (basarili, hata, rapor) = await _raporService.GuncelleAsync(id, ogrenciId, dto);
        if (!basarili) return NotFound(new { message = hata });

        return Ok(rapor);
    }

    [HttpDelete("{id}")]
    [Authorize(Roles = "Student")]
    public async Task<IActionResult> Sil(int id)
    {
        var ogrenciId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(ogrenciId)) return Unauthorized();

        var (basarili, hata) = await _raporService.SilAsync(id, ogrenciId);
        if (!basarili) return NotFound(new { message = hata });

        return NoContent();
    }
}
