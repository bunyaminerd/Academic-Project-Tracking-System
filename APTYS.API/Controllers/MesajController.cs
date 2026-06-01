using APTYS.Core.DTOs.Mesaj;
using APTYS.Core.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace APTYS.API.Controllers;

[Route("api/[controller]")]
[ApiController]
[Authorize(Roles = "Student,Advisor")]
public class MesajController : ControllerBase
{
    private readonly IDogrudanMesajService _mesajService;

    public MesajController(IDogrudanMesajService mesajService)
    {
        _mesajService = mesajService;
    }

    [HttpGet("kisiler")]
    public async Task<IActionResult> KisileriGetir()
    {
        var kullaniciId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var rol = User.FindFirstValue(ClaimTypes.Role);
        if (string.IsNullOrEmpty(kullaniciId) || string.IsNullOrEmpty(rol)) return Unauthorized();

        var liste = await _mesajService.KisileriGetirAsync(kullaniciId, rol);
        return Ok(liste);
    }

    [HttpGet("gelen")]
    public async Task<IActionResult> GelenKutusuGetir()
    {
        var kullaniciId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var rol = User.FindFirstValue(ClaimTypes.Role);
        if (string.IsNullOrEmpty(kullaniciId) || string.IsNullOrEmpty(rol)) return Unauthorized();

        var liste = await _mesajService.GelenKutusuGetirAsync(kullaniciId, rol);
        return Ok(liste);
    }

    [HttpGet("gonderilen")]
    public async Task<IActionResult> GonderilenKutusuGetir()
    {
        var kullaniciId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var rol = User.FindFirstValue(ClaimTypes.Role);
        if (string.IsNullOrEmpty(kullaniciId) || string.IsNullOrEmpty(rol)) return Unauthorized();

        var liste = await _mesajService.GonderilenKutusuGetirAsync(kullaniciId, rol);
        return Ok(liste);
    }

    [HttpGet("geri-donusum")]
    public async Task<IActionResult> GeriDonusumKutusuGetir()
    {
        var kullaniciId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var rol = User.FindFirstValue(ClaimTypes.Role);
        if (string.IsNullOrEmpty(kullaniciId) || string.IsNullOrEmpty(rol)) return Unauthorized();

        var liste = await _mesajService.GeriDonusumKutusuGetirAsync(kullaniciId, rol);
        return Ok(liste);
    }

    [HttpGet("konusma/{digerKullaniciId}")]
    public async Task<IActionResult> KonusmayiGetir(string digerKullaniciId)
    {
        var kullaniciId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var rol = User.FindFirstValue(ClaimTypes.Role);
        if (string.IsNullOrEmpty(kullaniciId) || string.IsNullOrEmpty(rol)) return Unauthorized();

        var (basarili, hata, mesajlar) = await _mesajService.KonusmayiGetirAsync(kullaniciId, rol, digerKullaniciId);
        if (!basarili) return BadRequest(new { message = hata });
        return Ok(mesajlar);
    }

    [HttpPost]
    public async Task<IActionResult> MesajGonder([FromBody] MesajGonderDto dto)
    {
        if (!ModelState.IsValid) return BadRequest(ModelState);

        var kullaniciId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var rol = User.FindFirstValue(ClaimTypes.Role);
        if (string.IsNullOrEmpty(kullaniciId) || string.IsNullOrEmpty(rol)) return Unauthorized();

        var (basarili, hata, mesaj) = await _mesajService.MesajGonderAsync(kullaniciId, rol, dto);
        if (!basarili) return BadRequest(new { message = hata });
        return Ok(mesaj);
    }

    [HttpPatch("konusma/{digerKullaniciId}/okundu")]
    public async Task<IActionResult> KonusmayiOkunduYap(string digerKullaniciId)
    {
        var kullaniciId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var rol = User.FindFirstValue(ClaimTypes.Role);
        if (string.IsNullOrEmpty(kullaniciId) || string.IsNullOrEmpty(rol)) return Unauthorized();

        var (basarili, hata) = await _mesajService.KonusmayiOkunduYapAsync(kullaniciId, rol, digerKullaniciId);
        if (!basarili) return BadRequest(new { message = hata });
        return NoContent();
    }

    [HttpPatch("{mesajId}/okundu")]
    public async Task<IActionResult> MesajiOkunduYap(int mesajId)
    {
        var kullaniciId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var rol = User.FindFirstValue(ClaimTypes.Role);
        if (string.IsNullOrEmpty(kullaniciId) || string.IsNullOrEmpty(rol)) return Unauthorized();

        var (basarili, hata) = await _mesajService.MesajiOkunduYapAsync(kullaniciId, rol, mesajId);
        if (!basarili) return BadRequest(new { message = hata });
        return NoContent();
    }

    [HttpPatch("{mesajId}/sil")]
    public async Task<IActionResult> MesajiSil(int mesajId)
    {
        var kullaniciId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var rol = User.FindFirstValue(ClaimTypes.Role);
        if (string.IsNullOrEmpty(kullaniciId) || string.IsNullOrEmpty(rol)) return Unauthorized();

        var (basarili, hata) = await _mesajService.MesajiSilAsync(kullaniciId, rol, mesajId);
        if (!basarili) return BadRequest(new { message = hata });
        return NoContent();
    }

    [HttpPatch("{mesajId}/geri-yukle")]
    public async Task<IActionResult> MesajiGeriYukle(int mesajId)
    {
        var kullaniciId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var rol = User.FindFirstValue(ClaimTypes.Role);
        if (string.IsNullOrEmpty(kullaniciId) || string.IsNullOrEmpty(rol)) return Unauthorized();

        var (basarili, hata) = await _mesajService.MesajiGeriYukleAsync(kullaniciId, rol, mesajId);
        if (!basarili) return BadRequest(new { message = hata });
        return NoContent();
    }

    [HttpGet("okunmamis-sayisi")]
    public async Task<IActionResult> OkunmamisMesajSayisi()
    {
        var kullaniciId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        var rol = User.FindFirstValue(ClaimTypes.Role);
        if (string.IsNullOrEmpty(kullaniciId) || string.IsNullOrEmpty(rol)) return Unauthorized();

        var sayi = await _mesajService.OkunmamisMesajSayisiAsync(kullaniciId, rol);
        return Ok(new { sayi });
    }
}
