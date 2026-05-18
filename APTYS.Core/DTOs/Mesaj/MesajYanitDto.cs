namespace APTYS.Core.DTOs.Mesaj;

public class MesajYanitDto
{
    public int Id { get; set; }
    public string GonderenId { get; set; } = string.Empty;
    public string GonderenAdi { get; set; } = string.Empty;
    public string AliciId { get; set; } = string.Empty;
    public string AliciAdi { get; set; } = string.Empty;
    public int BasvuruId { get; set; }
    public string Konu { get; set; } = string.Empty;
    public string Icerik { get; set; } = string.Empty;
    public DateTime OlusturulmaTarihi { get; set; }
    public bool Okundu { get; set; }
}
