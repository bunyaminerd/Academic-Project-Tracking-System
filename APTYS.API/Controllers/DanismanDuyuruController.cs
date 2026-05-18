using APTYS.Core.DTOs.DanismanDuyuru;
using APTYS.Core.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace APTYS.API.Controllers;

[ApiController]
[Route("api/danisman-duyuru")]
[Authorize]
public class DanismanDuyuruController : ControllerBase
{
    private readonly IDanismanDuyuruService _service;

    public DanismanDuyuruController(IDanismanDuyuruService service)
    {
        _service = service;
    }

    [HttpPost]
    [Authorize(Roles = "Advisor")]
    public async Task<IActionResult> Olustur([FromBody] DuyuruOlusturDto dto)
    {
        var danismanId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(danismanId)) return Unauthorized();

        var (basarili, hata, duyuru) = await _service.OlusturAsync(danismanId, dto);
        if (!basarili) return BadRequest(new { message = hata });

        return Ok(duyuru);
    }

    [HttpGet("benim")]
    [Authorize(Roles = "Advisor")]
    public async Task<IActionResult> BenimDuyurularim()
    {
        var danismanId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(danismanId)) return Unauthorized();

        var liste = await _service.DanismanDuyurulariniGetirAsync(danismanId);
        return Ok(liste);
    }

    [HttpGet("ogrencim")]
    [Authorize(Roles = "Student")]
    public async Task<IActionResult> OgrenciDuyurulari()
    {
        var ogrenciId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(ogrenciId)) return Unauthorized();

        var liste = await _service.OgrencininDuyurulariniGetirAsync(ogrenciId);
        return Ok(liste);
    }
}
