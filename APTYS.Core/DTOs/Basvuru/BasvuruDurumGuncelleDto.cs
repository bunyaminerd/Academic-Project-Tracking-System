using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using APTYS.Core.Enums;

namespace APTYS.Core.DTOs.Basvuru;

public class BasvuruDurumGuncelleDto
{
    [JsonPropertyName("durum")]
    [Required]
    public BasvuruDurumu Durum { get; set; }

    [JsonPropertyName("danismanNotu")]
    public string? DanismanNotu { get; set; }
}
