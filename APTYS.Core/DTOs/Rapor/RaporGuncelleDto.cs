using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace APTYS.Core.DTOs.Rapor;

public class RaporGuncelleDto
{
    [JsonPropertyName("baslik")]
    [Required(ErrorMessage = "Rapor başlığı zorunludur.")]
    [MaxLength(200)]
    public string Baslik { get; set; } = string.Empty;

    [JsonPropertyName("icerik")]
    [Required(ErrorMessage = "Rapor içeriği zorunludur.")]
    public string Icerik { get; set; } = string.Empty;

    [JsonPropertyName("tamamlandi")]
    public bool Tamamlandi { get; set; }

    [JsonPropertyName("raporTarihi")]
    public DateTime RaporTarihi { get; set; }
}
