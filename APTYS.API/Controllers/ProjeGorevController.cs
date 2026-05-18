using APTYS.Core.DTOs.Gantt;
using APTYS.Core.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace APTYS.API.Controllers;

[Route("api/[controller]")]
[ApiController]
[Authorize]
public class ProjeGorevController : ControllerBase
{
    private readonly IProjeGorevService _gorevService;

    public ProjeGorevController(IProjeGorevService gorevService)
    {
        _gorevService = gorevService;
    }

    [HttpPost]
    [Authorize(Roles = "Student")]
    public async Task<IActionResult> Olustur([FromBody] GorevOlusturDto dto)
    {
        if (!ModelState.IsValid) return BadRequest(ModelState);

        var ogrenciId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(ogrenciId)) return Unauthorized();

        var (basarili, hata, gorev) = await _gorevService.OlusturAsync(ogrenciId, dto);
        if (!basarili) return BadRequest(new { message = hata });

        return CreatedAtAction(nameof(BeniminkileriGetir), new { }, gorev);
    }

    [HttpGet("benim")]
    [Authorize(Roles = "Student")]
    public async Task<IActionResult> BeniminkileriGetir()
    {
        var ogrenciId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(ogrenciId)) return Unauthorized();

        var liste = await _gorevService.GorevleriGetirAsync(ogrenciId);
        return Ok(liste);
    }

    [HttpGet("ogrenci/{ogrenciId}")]
    [Authorize(Roles = "Advisor")]
    public async Task<IActionResult> OgrenciGorevleriniGetir(string ogrenciId)
    {
        var danismanId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(danismanId)) return Unauthorized();

        var liste = await _gorevService.DanismanIcinGetirAsync(ogrenciId, danismanId);
        return Ok(liste);
    }

    [HttpPut("{id}")]
    [Authorize(Roles = "Student")]
    public async Task<IActionResult> Guncelle(int id, [FromBody] GorevGuncelleDto dto)
    {
        if (!ModelState.IsValid) return BadRequest(ModelState);

        var ogrenciId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(ogrenciId)) return Unauthorized();

        var (basarili, hata, gorev) = await _gorevService.GuncelleAsync(id, ogrenciId, dto);
        if (!basarili) return BadRequest(new { message = hata });

        return Ok(gorev);
    }

    [HttpDelete("{id}")]
    [Authorize(Roles = "Student")]
    public async Task<IActionResult> Sil(int id)
    {
        var ogrenciId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(ogrenciId)) return Unauthorized();

        var (basarili, hata) = await _gorevService.SilAsync(id, ogrenciId);
        if (!basarili) return NotFound(new { message = hata });

        return NoContent();
    }
}
