using APTYS.Core.Enums;

namespace APTYS.Core.Entities;

public class ProjeGorev
{
    public int Id { get; set; }
    public string Baslik { get; set; } = string.Empty;
    public string? Aciklama { get; set; }
    public int BaslangicHaftasi { get; set; }
    public int BitisHaftasi { get; set; }
    public GorevDurumu Durum { get; set; } = GorevDurumu.Planlanmis;
    public int Sira { get; set; }
    public DateTime OlusturulmaTarihi { get; set; } = DateTime.UtcNow;
    public DateTime? GuncellemeTarihi { get; set; }

    public string OgrenciId { get; set; } = string.Empty;
    public Kullanici Ogrenci { get; set; } = null!;

    public int BasvuruId { get; set; }
    public ProjeBasvurusu Basvuru { get; set; } = null!;
}
