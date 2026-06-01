using Microsoft.AspNetCore.Identity;

namespace APTYS.Core.Entities;

public class Kullanici : IdentityUser
{
    public string AdSoyad { get; set; } = string.Empty;
    public int Kontenjan { get; set; } = 5;
}
