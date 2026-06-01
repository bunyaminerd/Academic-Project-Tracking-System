using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace APTYS.Core.DTOs.SistemAyar;

public class SistemAyarGuncelleDto
{
    [JsonPropertyName("deger")]
    [Required(ErrorMessage = "Ayar değeri zorunludur.")]
    public string Deger { get; set; } = string.Empty;
}
