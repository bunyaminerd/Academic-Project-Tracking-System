namespace APTYS.Core.Entities;

public class Bildirim
{
    public int Id { get; set; }
    public string KullaniciId { get; set; } = string.Empty;
    public string Baslik { get; set; } = string.Empty;
    public string Mesaj { get; set; } = string.Empty;
    public string? BaglantiUrl { get; set; }
    public bool Okundu { get; set; } = false;
    public DateTime OlusturmaTarihi { get; set; } = DateTime.UtcNow;

    public Kullanici Kullanici { get; set; } = null!;
}
