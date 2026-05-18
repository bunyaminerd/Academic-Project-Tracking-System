using APTYS.Core.DTOs.Basvuru;

namespace APTYS.Core.Interfaces;

public interface IBasvuruService
{
    Task<BasvuruYanitDto> OlusturAsync(string ogrenciId, BasvuruOlusturDto dto);
    Task<List<BasvuruYanitDto>> OgrenciBasvurulariniGetirAsync(string ogrenciId);
    Task<List<BasvuruYanitDto>> DanismanBasvurulariniGetirAsync(string danismanId);
    Task<BasvuruYanitDto?> DurumGuncelleAsync(int id, string danismanId, BasvuruDurumGuncelleDto dto);
}
