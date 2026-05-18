namespace APTYS.Core.DTOs.Dosya;

public class DosyaYuklemeDto
{
    public Stream Akis { get; set; } = Stream.Null;
    public string DosyaAdi { get; set; } = string.Empty;
    public string IcerikTuru { get; set; } = string.Empty;
    public long Boyut { get; set; }
    public int? HaftaNo { get; set; }
}
