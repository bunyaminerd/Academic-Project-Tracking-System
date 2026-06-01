using System.Text.Json.Serialization;

namespace APTYS.Core.DTOs.DanismanProjeKonusu;

public class DanismanProjeKonusuYanitDto
{
    [JsonPropertyName("id")]
    public int Id { get; set; }

    [JsonPropertyName("baslik")]
    public string Baslik { get; set; } = string.Empty;

    [JsonPropertyName("aciklama")]
    public string Aciklama { get; set; } = string.Empty;

    [JsonPropertyName("aktifMi")]
    public bool AktifMi { get; set; }

    [JsonPropertyName("danismanId")]
    public string DanismanId { get; set; } = string.Empty;

    [JsonPropertyName("danismanAdi")]
    public string DanismanAdi { get; set; } = string.Empty;
}
