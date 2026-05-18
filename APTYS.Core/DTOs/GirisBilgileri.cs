using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace APTYS.Core.DTOs;

public class GirisBilgileri
{
    [Required]
    [EmailAddress]
    public string Email { get; set; } = string.Empty;

    [Required]
    [JsonPropertyName("password")]
    public string Sifre { get; set; } = string.Empty;
}
