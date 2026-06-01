using APTYS.Core.Enums;

namespace APTYS.Core.Entities;

public class ProjeBasvurusu
{
    public int Id { get; set; }
    public string ProjeAdi { get; set; } = string.Empty;
    public string Aciklama { get; set; } = string.Empty;
    public BasvuruDurumu Durum { get; set; } = BasvuruDurumu.Beklemede;
    public string? DanismanNotu { get; set; }
    public DateTime OlusturulmaTarihi { get; set; } = DateTime.UtcNow;
    public DateTime? GuncellemeTarihi { get; set; }

    public int TercihSirasi { get; set; } = 1;

    public int? DanismanProjeKonusuId { get; set; }
    public DanismanProjeKonusu? DanismanProjeKonusu { get; set; }

    public string OgrenciId { get; set; } = string.Empty;
    public Kullanici Ogrenci { get; set; } = null!;

    public string DanismanId { get; set; } = string.Empty;
    public Kullanici Danisman { get; set; } = null!;
}
