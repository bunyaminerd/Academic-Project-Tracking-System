using APTYS.Core.Enums;

namespace APTYS.Core.Entities;

public class RaporTalebi
{
    public int Id { get; set; }
    public string? Mesaj { get; set; }
    public int? HaftaNo { get; set; }
    public TalepDurumu Durum { get; set; } = TalepDurumu.Beklemede;
    public DateTime OlusturulmaTarihi { get; set; } = DateTime.UtcNow;
    public DateTime? KarsilanmaTarihi { get; set; }

    public string DanismanId { get; set; } = string.Empty;
    public Kullanici Danisman { get; set; } = null!;

    public string OgrenciId { get; set; } = string.Empty;
    public Kullanici Ogrenci { get; set; } = null!;

    public int BasvuruId { get; set; }
    public ProjeBasvurusu Basvuru { get; set; } = null!;
}
