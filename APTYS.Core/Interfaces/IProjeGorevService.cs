using APTYS.Core.DTOs.Gantt;

namespace APTYS.Core.Interfaces;

public interface IProjeGorevService
{
    Task<(bool basarili, string? hata, GorevYanitDto? gorev)> OlusturAsync(string ogrenciId, GorevOlusturDto dto);
    Task<List<GorevYanitDto>> GorevleriGetirAsync(string ogrenciId);
    Task<List<GorevYanitDto>> DanismanIcinGetirAsync(string ogrenciId, string danismanId);
    Task<(bool basarili, string? hata, GorevYanitDto? gorev)> GuncelleAsync(int id, string ogrenciId, GorevGuncelleDto dto);
    Task<(bool basarili, string? hata)> SilAsync(int id, string ogrenciId);
}
