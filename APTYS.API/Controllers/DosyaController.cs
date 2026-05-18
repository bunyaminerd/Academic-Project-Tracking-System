using APTYS.Core.DTOs.Dosya;
using APTYS.Core.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace APTYS.API.Controllers;

[ApiController]
[Route("api/dosyalar")]
[Authorize]
public class DosyaController : ControllerBase
{
    private readonly IDosyaService _dosyaService;

    public DosyaController(IDosyaService dosyaService)
    {
        _dosyaService = dosyaService;
    }

    // Öğrenci: dosya yükle (haftaNo form field olarak opsiyonel)
    [HttpPost("yukle")]
    [Authorize(Roles = "Student")]
    [RequestSizeLimit(26_214_400)]
    public async Task<IActionResult> Yukle(IFormFile dosya, [FromForm] int? haftaNo)
    {
        var ogrenciId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(ogrenciId))
            return Unauthorized();

        if (dosya == null || dosya.Length == 0)
            return BadRequest(new { message = "Geçerli bir dosya seçilmedi." });

        var dto = new DosyaYuklemeDto
        {
            Akis = dosya.OpenReadStream(),
            DosyaAdi = dosya.FileName,
            IcerikTuru = dosya.ContentType,
            Boyut = dosya.Length,
            HaftaNo = haftaNo
        };

        var (basarili, hata, yanit) = await _dosyaService.YukleAsync(ogrenciId, dto);
        if (!basarili)
            return BadRequest(new { message = hata });

        return Ok(yanit);
    }

    // Öğrenci: kendi dosyalarını listele
    [HttpGet("benimkiler")]
    [Authorize(Roles = "Student")]
    public async Task<IActionResult> BenimDosyalarim()
    {
        var ogrenciId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(ogrenciId))
            return Unauthorized();

        var liste = await _dosyaService.OgrenciDosyalariniGetirAsync(ogrenciId);
        return Ok(liste);
    }

    // Öğrenci: dosya sil
    [HttpDelete("{id:int}")]
    [Authorize(Roles = "Student")]
    public async Task<IActionResult> Sil(int id)
    {
        var ogrenciId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(ogrenciId))
            return Unauthorized();

        var (basarili, hata) = await _dosyaService.SilAsync(id, ogrenciId);
        if (!basarili)
            return BadRequest(new { message = hata });

        return NoContent();
    }

    // Öğrenci + Danışman: dosya indir
    [HttpGet("{id:int}/indir")]
    public async Task<IActionResult> Indir(int id)
    {
        var kullaniciId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var rol = User.FindFirstValue(ClaimTypes.Role) ?? string.Empty;
        var danismanMi = rol == "Advisor";

        if (string.IsNullOrEmpty(kullaniciId))
            return Unauthorized();

        var (basarili, hata, fizikselYol, orijinalAd, dosyaTuru) =
            await _dosyaService.IndirAsync(id, kullaniciId, danismanMi);

        if (!basarili)
            return BadRequest(new { message = hata });

        var stream = System.IO.File.OpenRead(fizikselYol!);
        return File(stream, dosyaTuru ?? "application/octet-stream", orijinalAd);
    }

    // Danışman: öğrencinin dosyalarını listele
    [HttpGet("ogrenci/{ogrenciId}")]
    [Authorize(Roles = "Advisor")]
    public async Task<IActionResult> OgrenciDosyalari(string ogrenciId)
    {
        var danismanId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (string.IsNullOrEmpty(danismanId))
            return Unauthorized();

        var liste = await _dosyaService.OgrenciDosyalariniDanismanIcinGetirAsync(ogrenciId, danismanId);
        return Ok(liste);
    }
}
