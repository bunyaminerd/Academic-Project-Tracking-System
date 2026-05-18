using APTYS.Core.DTOs.Gantt;
using APTYS.Core.Entities;
using APTYS.Core.Enums;
using APTYS.Core.Interfaces;
using APTYS.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace APTYS.Infrastructure.Services;

public class ProjeGorevService : IProjeGorevService
{
    private readonly ApplicationDbContext _context;

    public ProjeGorevService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<(bool basarili, string? hata, GorevYanitDto? gorev)> OlusturAsync(
        string ogrenciId, GorevOlusturDto dto)
    {
        if (dto.BitisHaftasi < dto.BaslangicHaftasi)
            return (false, "Bitiş haftası başlangıç haftasından önce olamaz.", null);

        var onayliBasvuru = await _context.ProjeBasvurulari
            .FirstOrDefaultAsync(b => b.OgrenciId == ogrenciId && b.Durum == BasvuruDurumu.Onaylandi);

        if (onayliBasvuru == null)
            return (false, "Görev ekleyebilmek için onaylanmış bir proje başvurunuz olması gerekmektedir.", null);

        var gorev = new ProjeGorev
        {
            Baslik = dto.Baslik,
            Aciklama = dto.Aciklama,
            BaslangicHaftasi = dto.BaslangicHaftasi,
            BitisHaftasi = dto.BitisHaftasi,
            Sira = dto.Sira,
            Durum = GorevDurumu.Planlanmis,
            OlusturulmaTarihi = DateTime.UtcNow,
            OgrenciId = ogrenciId,
            BasvuruId = onayliBasvuru.Id
        };

        _context.ProjeGorevler.Add(gorev);
        await _context.SaveChangesAsync();

        return (true, null, await GetByIdAsync(gorev.Id));
    }

    public async Task<List<GorevYanitDto>> GorevleriGetirAsync(string ogrenciId)
    {
        var liste = await _context.ProjeGorevler
            .Include(g => g.Basvuru)
            .Where(g => g.OgrenciId == ogrenciId)
            .OrderBy(g => g.Sira)
            .ThenBy(g => g.BaslangicHaftasi)
            .ToListAsync();

        return liste.Select(MapToDto).ToList();
    }

    public async Task<List<GorevYanitDto>> DanismanIcinGetirAsync(string ogrenciId, string danismanId)
    {
        var yetkiVar = await _context.ProjeBasvurulari
            .AnyAsync(b => b.OgrenciId == ogrenciId
                        && b.DanismanId == danismanId
                        && b.Durum == BasvuruDurumu.Onaylandi);

        if (!yetkiVar) return [];

        return await GorevleriGetirAsync(ogrenciId);
    }

    public async Task<(bool basarili, string? hata, GorevYanitDto? gorev)> GuncelleAsync(
        int id, string ogrenciId, GorevGuncelleDto dto)
    {
        if (dto.BitisHaftasi < dto.BaslangicHaftasi)
            return (false, "Bitiş haftası başlangıç haftasından önce olamaz.", null);

        var gorev = await _context.ProjeGorevler
            .Include(g => g.Basvuru)
            .FirstOrDefaultAsync(g => g.Id == id && g.OgrenciId == ogrenciId);

        if (gorev == null)
            return (false, "Görev bulunamadı veya bu işlem için yetkiniz yok.", null);

        gorev.Baslik = dto.Baslik;
        gorev.Aciklama = dto.Aciklama;
        gorev.BaslangicHaftasi = dto.BaslangicHaftasi;
        gorev.BitisHaftasi = dto.BitisHaftasi;
        gorev.Durum = dto.Durum;
        gorev.Sira = dto.Sira;
        gorev.GuncellemeTarihi = DateTime.UtcNow;

        await _context.SaveChangesAsync();
        return (true, null, MapToDto(gorev));
    }

    public async Task<(bool basarili, string? hata)> SilAsync(int id, string ogrenciId)
    {
        var gorev = await _context.ProjeGorevler
            .FirstOrDefaultAsync(g => g.Id == id && g.OgrenciId == ogrenciId);

        if (gorev == null)
            return (false, "Görev bulunamadı veya bu işlem için yetkiniz yok.");

        _context.ProjeGorevler.Remove(gorev);
        await _context.SaveChangesAsync();
        return (true, null);
    }

    private async Task<GorevYanitDto> GetByIdAsync(int id)
    {
        var g = await _context.ProjeGorevler
            .Include(x => x.Basvuru)
            .FirstAsync(x => x.Id == id);
        return MapToDto(g);
    }

    private static GorevYanitDto MapToDto(ProjeGorev g) => new()
    {
        Id = g.Id,
        Baslik = g.Baslik,
        Aciklama = g.Aciklama,
        BaslangicHaftasi = g.BaslangicHaftasi,
        BitisHaftasi = g.BitisHaftasi,
        Durum = g.Durum,
        Sira = g.Sira,
        OlusturulmaTarihi = g.OlusturulmaTarihi,
        GuncellemeTarihi = g.GuncellemeTarihi,
        OgrenciId = g.OgrenciId,
        BasvuruId = g.BasvuruId,
        ProjeAdi = g.Basvuru?.ProjeAdi ?? string.Empty
    };
}
