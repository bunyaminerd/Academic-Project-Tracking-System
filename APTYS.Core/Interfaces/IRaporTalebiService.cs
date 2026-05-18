using APTYS.Core.DTOs.RaporTalebi;

namespace APTYS.Core.Interfaces;

public interface IRaporTalebiService
{
    Task<(bool basarili, string? hata, TalepYanitDto? talep)> OlusturAsync(string danismanId, TalepOlusturDto dto);
    Task<List<TalepYanitDto>> OgrencininBekleyenleriniGetirAsync(string ogrenciId);
    Task<List<TalepYanitDto>> DanismanTalepleriGetirAsync(string danismanId, string ogrenciId);
    Task KarsilandiOlarakIsaretle(string ogrenciId, int haftaNo);
}
