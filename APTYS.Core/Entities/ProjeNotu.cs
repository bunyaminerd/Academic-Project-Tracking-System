namespace APTYS.Core.Entities;

public class ProjeNotu
{
    public int Id { get; set; }
    /// <summary>Notun ait olduğu öğrencinin ID'si</summary>
    public string OgrenciId { get; set; } = string.Empty;
    public Kullanici? Ogrenci { get; set; }
    /// <summary>Notu yazan kişinin ID'si (öğrenci kendisi ya da danışman)</summary>
    public string YazanId { get; set; } = string.Empty;
    public Kullanici? Yazan { get; set; }
    public string Icerik { get; set; } = string.Empty;
    public DateTime OlusturulmaTarihi { get; set; }
}
