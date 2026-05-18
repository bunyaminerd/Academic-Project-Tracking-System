namespace APTYS.Core.DTOs.Rapor;

public class RaporYanitDto
{
    public int Id { get; set; }
    public int HaftaNo { get; set; }
    public string Baslik { get; set; } = string.Empty;
    public string Icerik { get; set; } = string.Empty;
    public bool Tamamlandi { get; set; }
    public DateTime RaporTarihi { get; set; }
    public DateTime OlusturulmaTarihi { get; set; }
    public DateTime? GuncellemeTarihi { get; set; }
    public string OgrenciId { get; set; } = string.Empty;
    public string OgrenciAdi { get; set; } = string.Empty;
    public int BasvuruId { get; set; }
    public string ProjeAdi { get; set; } = string.Empty;
}
