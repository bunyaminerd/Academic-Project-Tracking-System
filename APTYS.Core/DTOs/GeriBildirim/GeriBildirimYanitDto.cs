using APTYS.Core.Enums;

namespace APTYS.Core.DTOs.GeriBildirim;

public class GeriBildirimYanitDto
{
    public int Id { get; set; }
    public string Not { get; set; } = string.Empty;
    public GeriBildirimDurumu Durum { get; set; }
    public string DurumMetni { get; set; } = string.Empty;
    public DateTime OlusturulmaTarihi { get; set; }
    public DateTime? GuncellemeTarihi { get; set; }
    public string DanismanId { get; set; } = string.Empty;
    public string DanismanAdi { get; set; } = string.Empty;
    public string OgrenciId { get; set; } = string.Empty;
    public int RaporId { get; set; }
    public int HaftaNo { get; set; }
}
