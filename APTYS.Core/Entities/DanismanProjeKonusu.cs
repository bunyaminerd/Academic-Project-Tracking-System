namespace APTYS.Core.Entities;

public class DanismanProjeKonusu
{
    public int Id { get; set; }
    public string Baslik { get; set; } = string.Empty;
    public string Aciklama { get; set; } = string.Empty;
    public bool AktifMi { get; set; } = true;

    public string DanismanId { get; set; } = string.Empty;
    public Kullanici Danisman { get; set; } = null!;
}
