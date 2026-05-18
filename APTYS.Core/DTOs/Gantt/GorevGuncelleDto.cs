using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using APTYS.Core.Enums;

namespace APTYS.Core.DTOs.Gantt;

public class GorevGuncelleDto
{
    [JsonPropertyName("baslik")]
    [Required]
    [MaxLength(200)]
    public string Baslik { get; set; } = string.Empty;

    [JsonPropertyName("aciklama")]
    public string? Aciklama { get; set; }

    [JsonPropertyName("baslangicHaftasi")]
    [Range(1, 52)]
    public int BaslangicHaftasi { get; set; }

    [JsonPropertyName("bitisHaftasi")]
    [Range(1, 52)]
    public int BitisHaftasi { get; set; }

    [JsonPropertyName("durum")]
    public GorevDurumu Durum { get; set; }

    [JsonPropertyName("sira")]
    public int Sira { get; set; }
}
