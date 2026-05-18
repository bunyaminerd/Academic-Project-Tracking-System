using APTYS.Core.DTOs.Dosya;

namespace APTYS.Core.Interfaces;

public interface IDosyaService
{
    Task<(bool basarili, string? hata, DosyaYanitDto? dosya)> YukleAsync(string ogrenciId, DosyaYuklemeDto dto);
    Task<List<DosyaYanitDto>> OgrenciDosyalariniGetirAsync(string ogrenciId);
    Task<List<DosyaYanitDto>> OgrenciDosyalariniDanismanIcinGetirAsync(string ogrenciId, string danismanId);
    Task<(bool basarili, string? hata, string? fizikselYol, string? orijinalAd, string? dosyaTuru)> IndirAsync(int id, string kullaniciId, bool danismanMi);
    Task<(bool basarili, string? hata)> SilAsync(int id, string ogrenciId);
}
