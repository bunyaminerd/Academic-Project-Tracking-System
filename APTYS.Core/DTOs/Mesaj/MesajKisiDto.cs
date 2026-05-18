namespace APTYS.Core.DTOs.Mesaj;

public class MesajKisiDto
{
    public string KullaniciId { get; set; } = string.Empty;
    public string AdSoyad { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public int BasvuruId { get; set; }
    public string ProjeAdi { get; set; } = string.Empty;
    public int OkunmamisSayisi { get; set; }
}
