using APTYS.Core.Enums;

namespace APTYS.Core.DTOs.Basvuru;

public class BasvuruYanitDto
{
    public int Id { get; set; }
    public string ProjeAdi { get; set; } = string.Empty;
    public string Aciklama { get; set; } = string.Empty;
    public BasvuruDurumu Durum { get; set; }
    public string DurumMetni => Durum switch
    {
        BasvuruDurumu.Beklemede   => "Beklemede",
        BasvuruDurumu.Onaylandi   => "Onaylandı",
        BasvuruDurumu.Reddedildi  => "Reddedildi",
        _                         => "Bilinmiyor"
    };
    public string? DanismanNotu { get; set; }
    public DateTime OlusturulmaTarihi { get; set; }
    public DateTime? GuncellemeTarihi { get; set; }
    public string OgrenciId { get; set; } = string.Empty;
    public string OgrenciAdi { get; set; } = string.Empty;
    public string DanismanId { get; set; } = string.Empty;
    public string DanismanAdi { get; set; } = string.Empty;
    public int? DanismanProjeKonusuId { get; set; }
    public string? DanismanProjeKonusuBaslik { get; set; }
    public int TercihSirasi { get; set; }
}
