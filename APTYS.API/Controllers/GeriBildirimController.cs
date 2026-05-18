using APTYS.Core.DTOs.GeriBildirim;
using APTYS.Core.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace APTYS.API.Controllers;

[ApiController]
[Route("api/geri-bildirim")]
[Authorize]
public class GeriBildirimController : ControllerBase
{
    private readonly IGeriBildirimService _service;

    public GeriBildirimController(IGeriBildirimService service)
    {
        _service = service;
    }

    // Danışman: rapora geri bildirim ekle veya güncelle
    [HttpPost]
    [Authorize(Roles = "Advisor")]
    public async Task<IActionResult> OlusturVeyaGuncelle([FromBody] GeriBildirimOlusturDto dto)
    {
        var danismanId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(danismanId)) return Unauthorized();

        var (basarili, hata, bildirim) = await _service.OlusturVeyaGuncelleAsync(danismanId, dto);
        if (!basarili) return BadRequest(new { message = hata });

        return Ok(bildirim);
    }

    // Danışman + Öğrenci: belirli bir raporun geri bildirimini getir
    [HttpGet("rapor/{raporId:int}")]
    public async Task<IActionResult> RaporaBildirimGetir(int raporId)
    {
        var bildirim = await _service.RaporaBildirimGetirAsync(raporId);
        if (bildirim == null) return NoContent();
        return Ok(bildirim);
    }

    // Danışman: öğrencinin tüm raporlarına verilen geri bildirimleri getir
    [HttpGet("ogrenci/{ogrenciId}")]
    [Authorize(Roles = "Advisor")]
    public async Task<IActionResult> OgrenciBildirimleri(string ogrenciId)
    {
        var danismanId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(danismanId)) return Unauthorized();

        var liste = await _service.OgrenciBildirimleriniGetirAsync(ogrenciId, danismanId);
        return Ok(liste);
    }
}
