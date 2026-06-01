using APTYS.Core.Entities;
using APTYS.Infrastructure.Data;
using ClosedXML.Excel;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace APTYS.API.Controllers;

[Route("api/[controller]")]
[ApiController]
[Authorize(Roles = "Admin")]
public class AdminKullaniciController : ControllerBase
{
    private readonly UserManager<Kullanici> _userManager;
    private readonly ApplicationDbContext _context;

    public AdminKullaniciController(UserManager<Kullanici> userManager, ApplicationDbContext context)
    {
        _userManager = userManager;
        _context = context;
    }

    [HttpGet("danismanlar")]
    public async Task<IActionResult> GetDanismanlar()
    {
        var danismanlar = await _userManager.GetUsersInRoleAsync(DbInitializer.RoleAdvisor);

        var onayliOgrenciler = await _context.ProjeBasvurulari
            .Where(b => b.Durum == Core.Enums.BasvuruDurumu.Onaylandi)
            .GroupBy(b => b.DanismanId)
            .Select(g => new { DanismanId = g.Key, Adet = g.Count() })
            .ToDictionaryAsync(g => g.DanismanId, g => g.Adet);

        var result = danismanlar.Select(d => new
        {
            Id = d.Id,
            AdSoyad = d.AdSoyad,
            Email = d.Email,
            Kontenjan = d.Kontenjan,
            MevcutOgrenciSayisi = onayliOgrenciler.ContainsKey(d.Id) ? onayliOgrenciler[d.Id] : 0
        }).OrderBy(d => d.AdSoyad).ToList();

        return Ok(result);
    }

    [HttpPut("danisman-kontenjan/{id}")]
    public async Task<IActionResult> UpdateKontenjan(string id, [FromBody] int kontenjan)
    {
        var danisman = await _userManager.FindByIdAsync(id);
        if (danisman == null) return NotFound(new { message = "Danışman bulunamadı." });

        danisman.Kontenjan = kontenjan;
        await _userManager.UpdateAsync(danisman);

        return Ok(new { message = "Kontenjan başarıyla güncellendi." });
    }

    [HttpPost("excel-ogrenci-yukle")]
    public async Task<IActionResult> UploadStudentsExcel(IFormFile file)
    {
        if (file == null || file.Length == 0)
            return BadRequest(new { message = "Lütfen bir dosya seçin." });

        if (!file.FileName.EndsWith(".xlsx"))
            return BadRequest(new { message = "Sadece .xlsx formatındaki dosyalar kabul edilir." });

        var eklenenler = 0;
        var hatalilar = 0;
        var hataDetaylari = new List<string>();

        using (var stream = new MemoryStream())
        {
            await file.CopyToAsync(stream);
            using (var workbook = new XLWorkbook(stream))
            {
                var worksheet = workbook.Worksheets.First();
                var rows = worksheet.RangeUsed().RowsUsed().Skip(1); // İlk satır başlık varsayıyoruz

                foreach (var row in rows)
                {
                    // Varsayılan format: A = Ad Soyad, B = E-posta, C = Öğrenci No (Şifre olarak da kullanılabilir)
                    var adSoyad = row.Cell(1).GetValue<string>();
                    var email = row.Cell(2).GetValue<string>();
                    var ogrenciNo = row.Cell(3).GetValue<string>();

                    if (string.IsNullOrWhiteSpace(email) || string.IsNullOrWhiteSpace(adSoyad))
                        continue;

                    var existingUser = await _userManager.FindByEmailAsync(email);
                    if (existingUser != null)
                    {
                        hatalilar++;
                        hataDetaylari.Add($"{email} (Zaten mevcut)");
                        continue;
                    }

                    var user = new Kullanici
                    {
                        UserName = email,
                        Email = email,
                        AdSoyad = adSoyad,
                        EmailConfirmed = true
                    };

                    // Şifre olarak öğrenci numarası veya varsayılan bir şifre kullanıyoruz (Aptys2026!)
                    var password = !string.IsNullOrWhiteSpace(ogrenciNo) ? $"{ogrenciNo}Aa!" : "Aptys2026!";
                    var result = await _userManager.CreateAsync(user, password);

                    if (result.Succeeded)
                    {
                        await _userManager.AddToRoleAsync(user, DbInitializer.RoleStudent);
                        eklenenler++;
                    }
                    else
                    {
                        hatalilar++;
                        hataDetaylari.Add($"{email} ({string.Join(", ", result.Errors.Select(e => e.Description))})");
                    }
                }
            }
        }

        return Ok(new
        {
            message = "Excel işleme tamamlandı.",
            eklenenler,
            hatalilar,
            hataDetaylari
        });
    }
}
