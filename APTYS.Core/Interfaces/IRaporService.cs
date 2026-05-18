using APTYS.Core.DTOs.Rapor;

namespace APTYS.Core.Interfaces;

public interface IRaporService
{
    Task<(bool basarili, string? hata, RaporYanitDto? rapor)> OlusturAsync(string ogrenciId, RaporOlusturDto dto);
    Task<List<RaporYanitDto>> OgrenciRaporlariniGetirAsync(string ogrenciId);
    Task<List<RaporYanitDto>> OgrenciRaporlariniDanismanIcinGetirAsync(string ogrenciId, string danismanId);
    Task<(bool basarili, string? hata, RaporYanitDto? rapor)> GuncelleAsync(int id, string ogrenciId, RaporGuncelleDto dto);
    Task<(bool basarili, string? hata)> SilAsync(int id, string ogrenciId);
}
