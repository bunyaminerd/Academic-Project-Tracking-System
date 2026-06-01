using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace APTYS.Core.DTOs.Basvuru;

public class BasvuruOlusturDto
{
    [JsonPropertyName("projeAdi")]
    [MaxLength(200)]
    public string? ProjeAdi { get; set; }

    [JsonPropertyName("aciklama")]
    public string? Aciklama { get; set; }

    [JsonPropertyName("danismanId")]
    [Required(ErrorMessage = "Danışman seçimi zorunludur.")]
    public string DanismanId { get; set; } = string.Empty;

    [JsonPropertyName("danismanProjeKonusuId")]
    public int? DanismanProjeKonusuId { get; set; }

    [JsonPropertyName("tercihSirasi")]
    [Range(1, 3, ErrorMessage = "Tercih sırası 1 ile 3 arasında olmalıdır.")]
    public int TercihSirasi { get; set; } = 1;
}
