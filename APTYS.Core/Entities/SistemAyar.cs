namespace APTYS.Core.Entities;

public class SistemAyar
{
    public int Id { get; set; }
    public string Anahtar { get; set; } = string.Empty;
    public string Deger { get; set; } = string.Empty;
    public string? Aciklama { get; set; }
}
