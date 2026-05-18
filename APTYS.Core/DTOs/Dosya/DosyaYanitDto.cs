namespace APTYS.Core.DTOs.Dosya;

public class DosyaYanitDto
{
    public int Id { get; set; }
    public string OrijinalAd { get; set; } = string.Empty;
    public long DosyaBoyutu { get; set; }
    public string DosyaTuru { get; set; } = string.Empty;
    public DateTime YuklemeTarihi { get; set; }
    public int? HaftaNo { get; set; }
    public string OgrenciId { get; set; } = string.Empty;
    public string OgrenciAdi { get; set; } = string.Empty;
    public int BasvuruId { get; set; }
    public string ProjeAdi { get; set; } = string.Empty;
}
