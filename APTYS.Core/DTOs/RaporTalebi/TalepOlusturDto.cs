using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace APTYS.Core.DTOs.RaporTalebi;

public class TalepOlusturDto
{
    [JsonPropertyName("ogrenciId")]
    [Required]
    public string OgrenciId { get; set; } = string.Empty;

    [JsonPropertyName("mesaj")]
    [MaxLength(500)]
    public string? Mesaj { get; set; }

    [JsonPropertyName("haftaNo")]
    [Range(1, 52)]
    public int? HaftaNo { get; set; }
}
