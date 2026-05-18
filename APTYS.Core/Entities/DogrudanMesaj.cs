namespace APTYS.Core.Entities;

public class DogrudanMesaj
{
    public int Id { get; set; }
    public string GonderenId { get; set; } = string.Empty;
    public Kullanici Gonderen { get; set; } = null!;
    public string AliciId { get; set; } = string.Empty;
    public Kullanici Alici { get; set; } = null!;
    public int BasvuruId { get; set; }
    public ProjeBasvurusu Basvuru { get; set; } = null!;
    public string Konu { get; set; } = string.Empty;
    public string Icerik { get; set; } = string.Empty;
    public DateTime OlusturulmaTarihi { get; set; } = DateTime.UtcNow;
    public bool Okundu { get; set; } = false;
    public bool GonderenSilindi { get; set; } = false;
    public DateTime? GonderenSilinmeTarihi { get; set; }
    public bool AliciSilindi { get; set; } = false;
    public DateTime? AliciSilinmeTarihi { get; set; }
}
