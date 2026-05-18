namespace APTYS.Core.DTOs.DanismanDuyuru;

public class DuyuruYanitDto
{
    public int Id { get; set; }
    public string Baslik { get; set; } = string.Empty;
    public string Icerik { get; set; } = string.Empty;
    public DateTime OlusturulmaTarihi { get; set; }
    public DateTime? GuncellemeTarihi { get; set; }
    public string DanismanId { get; set; } = string.Empty;
    public string DanismanAdi { get; set; } = string.Empty;
}
