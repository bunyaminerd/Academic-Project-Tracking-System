namespace APTYS.Core.Entities;

public class DanismanDuyurusu
{
    public int Id { get; set; }
    public string Baslik { get; set; } = string.Empty;
    public string Icerik { get; set; } = string.Empty;
    public DateTime OlusturulmaTarihi { get; set; } = DateTime.UtcNow;
    public DateTime? GuncellemeTarihi { get; set; }

    public string DanismanId { get; set; } = string.Empty;
    public Kullanici Danisman { get; set; } = null!;
}
