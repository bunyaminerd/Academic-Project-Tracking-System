using APTYS.Core.DTOs.GeriBildirim;

namespace APTYS.Core.Interfaces;

public interface IGeriBildirimService
{
    Task<(bool basarili, string? hata, GeriBildirimYanitDto? bildirim)> OlusturVeyaGuncelleAsync(
        string danismanId, GeriBildirimOlusturDto dto);

    Task<GeriBildirimYanitDto?> RaporaBildirimGetirAsync(int raporId);

    Task<List<GeriBildirimYanitDto>> OgrenciBildirimleriniGetirAsync(
        string ogrenciId, string danismanId);
}
