using APTYS.Core.DTOs.RaporTalebi;
using APTYS.Core.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace APTYS.API.Controllers;

[Route("api/rapor-talebi")]
[ApiController]
[Authorize]
public class RaporTalebiController : ControllerBase
{
    private readonly IRaporTalebiService _talepService;

    public RaporTalebiController(IRaporTalebiService talepService)
    {
        _talepService = talepService;
    }

    [HttpPost]
    [Authorize(Roles = "Advisor")]
    public async Task<IActionResult> OlusturTalep([FromBody] TalepOlusturDto dto)
    {
        if (!ModelState.IsValid) return BadRequest(ModelState);

        var danismanId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(danismanId)) return Unauthorized();

        var (basarili, hata, talep) = await _talepService.OlusturAsync(danismanId, dto);
        if (!basarili) return BadRequest(new { message = hata });

        return Ok(talep);
    }

    [HttpGet("ogrenci/{ogrenciId}")]
    [Authorize(Roles = "Advisor")]
    public async Task<IActionResult> OgrenciTalepleri(string ogrenciId)
    {
        var danismanId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(danismanId)) return Unauthorized();

        var liste = await _talepService.DanismanTalepleriGetirAsync(danismanId, ogrenciId);
        return Ok(liste);
    }

    [HttpGet("bekleyen")]
    [Authorize(Roles = "Student")]
    public async Task<IActionResult> BekleyenTalepleri()
    {
        var ogrenciId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(ogrenciId)) return Unauthorized();

        var liste = await _talepService.OgrencininBekleyenleriniGetirAsync(ogrenciId);
        return Ok(liste);
    }
}
