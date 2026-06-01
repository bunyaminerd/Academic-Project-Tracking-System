using System.Text.Json.Serialization;

namespace APTYS.Core.DTOs.SistemAyar;

public class SistemAyarYanitDto
{
    [JsonPropertyName("anahtar")]
    public string Anahtar { get; set; } = string.Empty;

    [JsonPropertyName("deger")]
    public string Deger { get; set; } = string.Empty;

    [JsonPropertyName("aciklama")]
    public string? Aciklama { get; set; }
}
