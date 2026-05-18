using APTYS.Core.DTOs;
using Microsoft.AspNetCore.Identity;

namespace APTYS.Core.Interfaces;

public interface IAuthService
{
    Task<IdentityResult> RegisterAsync(KayitBilgileri kayitBilgileri);
    Task<string?> LoginAsync(GirisBilgileri girisBilgileri);
}
