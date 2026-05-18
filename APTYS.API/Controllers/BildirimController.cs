using APTYS.Core.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace APTYS.API.Controllers;

[Route("api/[controller]")]
[ApiController]
[Authorize]
public class BildirimController : ControllerBase
{
    private readonly IBildirimService _bildirimService;

    public BildirimController(IBildirimService bildirimService)
    {
        _bildirimService = bildirimService;
    }

    private string KullaniciIdGetir() => User.FindFirstValue(ClaimTypes.NameIdentifier)!;

    [HttpGet]
    public async Task<IActionResult> BildirimleriGetir()
    {
        var bildirimler = await _bildirimService.KullaniciBildirimleriniGetir(KullaniciIdGetir());
        return Ok(bildirimler);
    }

    [HttpGet("okunmamis-sayisi")]
    public async Task<IActionResult> OkunmamisSayisi()
    {
        var sayi = await _bildirimService.OkunmamisSayisi(KullaniciIdGetir());
        return Ok(new { sayi });
    }

    [HttpPatch("{id}/okundu")]
    public async Task<IActionResult> OkunduIsaretle(int id)
    {
        await _bildirimService.OkunduIsaretle(id, KullaniciIdGetir());
        return NoContent();
    }

    [HttpPatch("tumunu-oku")]
    public async Task<IActionResult> TumunuOkunduIsaretle()
    {
        await _bildirimService.TumunuOkunduIsaretle(KullaniciIdGetir());
        return NoContent();
    }
}
