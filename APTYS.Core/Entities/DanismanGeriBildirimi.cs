using APTYS.Core.Enums;

namespace APTYS.Core.Entities;

public class DanismanGeriBildirimi
{
    public int Id { get; set; }
    public string Not { get; set; } = string.Empty;
    public GeriBildirimDurumu Durum { get; set; } = GeriBildirimDurumu.Yeterli;
    public DateTime OlusturulmaTarihi { get; set; } = DateTime.UtcNow;
    public DateTime? GuncellemeTarihi { get; set; }

    public string DanismanId { get; set; } = string.Empty;
    public Kullanici Danisman { get; set; } = null!;

    public string OgrenciId { get; set; } = string.Empty;
    public Kullanici Ogrenci { get; set; } = null!;

    // Her rapora yalnızca bir geri bildirim
    public int RaporId { get; set; }
    public HaftalikRapor Rapor { get; set; } = null!;
}
