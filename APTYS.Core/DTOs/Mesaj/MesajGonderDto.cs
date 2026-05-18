using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace APTYS.Core.DTOs.Mesaj;

public class MesajGonderDto
{
    [JsonPropertyName("aliciId")]
    [Required(ErrorMessage = "Alıcı bilgisi zorunludur.")]
    public string AliciId { get; set; } = string.Empty;

    [JsonPropertyName("konu")]
    [Required(ErrorMessage = "Konu zorunludur.")]
    [MaxLength(200, ErrorMessage = "Konu en fazla 200 karakter olabilir.")]
    public string Konu { get; set; } = string.Empty;

    [JsonPropertyName("icerik")]
    [Required(ErrorMessage = "Mesaj içeriği zorunludur.")]
    [MaxLength(2000, ErrorMessage = "Mesaj en fazla 2000 karakter olabilir.")]
    public string Icerik { get; set; } = string.Empty;
}
