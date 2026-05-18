using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace APTYS.Core.DTOs.Basvuru;

public class BasvuruOlusturDto
{
    [JsonPropertyName("projeAdi")]
    [Required(ErrorMessage = "Proje adı zorunludur.")]
    [MaxLength(200)]
    public string ProjeAdi { get; set; } = string.Empty;

    [JsonPropertyName("aciklama")]
    [Required(ErrorMessage = "Proje açıklaması zorunludur.")]
    public string Aciklama { get; set; } = string.Empty;

    [JsonPropertyName("danismanId")]
    [Required(ErrorMessage = "Danışman seçimi zorunludur.")]
    public string DanismanId { get; set; } = string.Empty;
}
