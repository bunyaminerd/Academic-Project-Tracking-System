using APTYS.Core.DTOs.DanismanDuyuru;

namespace APTYS.Core.Interfaces;

public interface IDanismanDuyuruService
{
    Task<(bool basarili, string? hata, DuyuruYanitDto? duyuru)> OlusturAsync(string danismanId, DuyuruOlusturDto dto);
    Task<List<DuyuruYanitDto>> DanismanDuyurulariniGetirAsync(string danismanId);
    Task<List<DuyuruYanitDto>> OgrencininDuyurulariniGetirAsync(string ogrenciId);
}
