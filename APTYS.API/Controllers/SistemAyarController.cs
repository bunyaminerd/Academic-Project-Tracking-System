using APTYS.Core.DTOs.SistemAyar;
using APTYS.Core.Entities;
using APTYS.Infrastructure.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace APTYS.API.Controllers;

[Route("api/[controller]")]
[ApiController]
public class SistemAyarController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public SistemAyarController(ApplicationDbContext context)
    {
        _context = context;
    }

    [HttpGet("{anahtar}")]
    public async Task<IActionResult> Getir(string anahtar)
    {
        var ayar = await _context.SistemAyarlari.FirstOrDefaultAsync(s => s.Anahtar == anahtar);
        if (ayar == null)
        {
            return NotFound(new { message = "Ayar bulunamadı." });
        }

        return Ok(new SistemAyarYanitDto
        {
            Anahtar = ayar.Anahtar,
            Deger = ayar.Deger,
            Aciklama = ayar.Aciklama
        });
    }

    [HttpPut("{anahtar}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Guncelle(string anahtar, [FromBody] SistemAyarGuncelleDto dto)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        var ayar = await _context.SistemAyarlari.FirstOrDefaultAsync(s => s.Anahtar == anahtar);
        if (ayar == null)
        {
            // Yoksa oluştur (Upsert mantığı)
            ayar = new SistemAyar
            {
                Anahtar = anahtar,
                Deger = dto.Deger,
                Aciklama = "Sistem tarafından oluşturuldu."
            };
            _context.SistemAyarlari.Add(ayar);
        }
        else
        {
            ayar.Deger = dto.Deger;
        }

        await _context.SaveChangesAsync();

        return Ok(new SistemAyarYanitDto
        {
            Anahtar = ayar.Anahtar,
            Deger = ayar.Deger,
            Aciklama = ayar.Aciklama
        });
    }
}
