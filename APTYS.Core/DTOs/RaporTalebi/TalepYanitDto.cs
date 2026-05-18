using APTYS.Core.Enums;

namespace APTYS.Core.DTOs.RaporTalebi;

public class TalepYanitDto
{
    public int Id { get; set; }
    public string? Mesaj { get; set; }
    public int? HaftaNo { get; set; }
    public TalepDurumu Durum { get; set; }
    public string DurumMetni => Durum == TalepDurumu.Beklemede ? "Beklemede" : "Karşılandı";
    public DateTime OlusturulmaTarihi { get; set; }
    public DateTime? KarsilanmaTarihi { get; set; }
    public string DanismanId { get; set; } = string.Empty;
    public string DanismanAdi { get; set; } = string.Empty;
    public string OgrenciId { get; set; } = string.Empty;
    public string OgrenciAdi { get; set; } = string.Empty;
    public int BasvuruId { get; set; }
    public string ProjeAdi { get; set; } = string.Empty;
}
