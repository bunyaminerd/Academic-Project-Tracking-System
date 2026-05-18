using APTYS.Core.DTOs;
using APTYS.Core.Entities;
using APTYS.Infrastructure.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

namespace APTYS.API.Controllers;

[Route("api/[controller]")]
[ApiController]
[Authorize]
public class KullaniciController : ControllerBase
{
    private readonly UserManager<Kullanici> _userManager;

    public KullaniciController(UserManager<Kullanici> userManager)
    {
        _userManager = userManager;
    }

    [HttpGet("danismanlar")]
    public async Task<IActionResult> DanismanlariGetir()
    {
        var danismanlar = await _userManager.GetUsersInRoleAsync(DbInitializer.RoleAdvisor);

        var liste = danismanlar
            .OrderBy(u => u.AdSoyad)
            .Select(u => new KullaniciYanitDto
            {
                Id = u.Id,
                AdSoyad = u.AdSoyad,
                Email = u.Email ?? string.Empty
            })
            .ToList();

        return Ok(liste);
    }
}
