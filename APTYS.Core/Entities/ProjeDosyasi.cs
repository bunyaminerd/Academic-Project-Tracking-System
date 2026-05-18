namespace APTYS.Core.Entities;

public class ProjeDosyasi
{
    public int Id { get; set; }
    public string DosyaAdi { get; set; } = string.Empty;
    public string OrijinalAd { get; set; } = string.Empty;
    public string DosyaYolu { get; set; } = string.Empty;
    public long DosyaBoyutu { get; set; }
    public string DosyaTuru { get; set; } = string.Empty;
    public DateTime YuklemeTarihi { get; set; } = DateTime.UtcNow;

    public int? HaftaNo { get; set; }

    public string OgrenciId { get; set; } = string.Empty;
    public Kullanici Ogrenci { get; set; } = null!;

    public int BasvuruId { get; set; }
    public ProjeBasvurusu Basvuru { get; set; } = null!;
}
