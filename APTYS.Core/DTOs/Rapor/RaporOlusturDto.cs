using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace APTYS.Core.DTOs.Rapor;

public class RaporOlusturDto
{
    [JsonPropertyName("haftaNo")]
    [Required]
    [Range(1, 52, ErrorMessage = "Hafta numarası 1-52 arasında olmalıdır.")]
    public int HaftaNo { get; set; }

    [JsonPropertyName("baslik")]
    [Required(ErrorMessage = "Rapor başlığı zorunludur.")]
    [MaxLength(200)]
    public string Baslik { get; set; } = string.Empty;

    [JsonPropertyName("icerik")]
    [Required(ErrorMessage = "Rapor içeriği zorunludur.")]
    public string Icerik { get; set; } = string.Empty;

    [JsonPropertyName("tamamlandi")]
    public bool Tamamlandi { get; set; } = false;

    [JsonPropertyName("raporTarihi")]
    public DateTime RaporTarihi { get; set; } = DateTime.UtcNow;
}
