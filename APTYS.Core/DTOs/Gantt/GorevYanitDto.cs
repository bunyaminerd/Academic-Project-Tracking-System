using APTYS.Core.Enums;

namespace APTYS.Core.DTOs.Gantt;

public class GorevYanitDto
{
    public int Id { get; set; }
    public string Baslik { get; set; } = string.Empty;
    public string? Aciklama { get; set; }
    public int BaslangicHaftasi { get; set; }
    public int BitisHaftasi { get; set; }
    public GorevDurumu Durum { get; set; }
    public string DurumMetni => Durum switch
    {
        GorevDurumu.Planlanmis   => "Planlandı",
        GorevDurumu.DevamEdiyor  => "Devam Ediyor",
        GorevDurumu.Tamamlandi   => "Tamamlandı",
        _                        => "Bilinmiyor"
    };
    public int Sira { get; set; }
    public DateTime OlusturulmaTarihi { get; set; }
    public DateTime? GuncellemeTarihi { get; set; }
    public string OgrenciId { get; set; } = string.Empty;
    public int BasvuruId { get; set; }
    public string ProjeAdi { get; set; } = string.Empty;
}
