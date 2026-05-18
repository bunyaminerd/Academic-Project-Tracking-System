using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace APTYS.Core.DTOs.Gantt;

public class GorevOlusturDto
{
    [JsonPropertyName("baslik")]
    [Required(ErrorMessage = "Görev başlığı zorunludur.")]
    [MaxLength(200)]
    public string Baslik { get; set; } = string.Empty;

    [JsonPropertyName("aciklama")]
    public string? Aciklama { get; set; }

    [JsonPropertyName("baslangicHaftasi")]
    [Required]
    [Range(1, 52)]
    public int BaslangicHaftasi { get; set; }

    [JsonPropertyName("bitisHaftasi")]
    [Required]
    [Range(1, 52)]
    public int BitisHaftasi { get; set; }

    [JsonPropertyName("sira")]
    public int Sira { get; set; }
}
