namespace APTYS.Core.DTOs.Bildirim;

public class BildirimYanitDto
{
    public int Id { get; set; }
    public string Baslik { get; set; } = string.Empty;
    public string Mesaj { get; set; } = string.Empty;
    public string? BaglantiUrl { get; set; }
    public bool Okundu { get; set; }
    public DateTime OlusturmaTarihi { get; set; }
}
