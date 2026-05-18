using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace APTYS.Core.DTOs;

public class KayitBilgileri
{
    [Required]
    [JsonPropertyName("fullName")]
    public string AdSoyad { get; set; } = string.Empty;

    [Required]
    [EmailAddress]
    public string Email { get; set; } = string.Empty;

    [Required]
    [MinLength(6)]
    [JsonPropertyName("password")]
    public string Sifre { get; set; } = string.Empty;
}
