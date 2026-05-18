namespace APTYS.Core.Entities;

public class HaftalikRapor
{
    public int Id { get; set; }
    public int HaftaNo { get; set; }
    public string Baslik { get; set; } = string.Empty;
    public string Icerik { get; set; } = string.Empty;
    public bool Tamamlandi { get; set; } = false;
    public DateTime RaporTarihi { get; set; } = DateTime.UtcNow;
    public DateTime OlusturulmaTarihi { get; set; } = DateTime.UtcNow;
    public DateTime? GuncellemeTarihi { get; set; }

    public string OgrenciId { get; set; } = string.Empty;
    public Kullanici Ogrenci { get; set; } = null!;

    public int BasvuruId { get; set; }
    public ProjeBasvurusu Basvuru { get; set; } = null!;
}
