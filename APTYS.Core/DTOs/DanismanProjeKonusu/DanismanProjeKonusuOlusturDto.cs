using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace APTYS.Core.DTOs.DanismanProjeKonusu;

public class DanismanProjeKonusuOlusturDto
{
    [JsonPropertyName("baslik")]
    [Required(ErrorMessage = "Proje başlığı zorunludur.")]
    [MaxLength(200)]
    public string Baslik { get; set; } = string.Empty;

    [JsonPropertyName("aciklama")]
    [Required(ErrorMessage = "Proje açıklaması zorunludur.")]
    public string Aciklama { get; set; } = string.Empty;
}
