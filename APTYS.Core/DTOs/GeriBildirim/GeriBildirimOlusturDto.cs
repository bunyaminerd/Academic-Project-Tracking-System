using APTYS.Core.Enums;

namespace APTYS.Core.DTOs.GeriBildirim;

public class GeriBildirimOlusturDto
{
    public int RaporId { get; set; }
    public string OgrenciId { get; set; } = string.Empty;
    public string Not { get; set; } = string.Empty;
    public GeriBildirimDurumu Durum { get; set; } = GeriBildirimDurumu.Yeterli;
}
