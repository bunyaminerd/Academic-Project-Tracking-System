namespace APTYS.Core.Entities;

public class SistemDuyuru
{
    public int Id { get; set; }
    public string Baslik { get; set; } = string.Empty;
    public string Mesaj { get; set; } = string.Empty;
    public DateTime OlusturulmaTarihi { get; set; } = DateTime.UtcNow;
    public bool AktifMi { get; set; } = true;
}
