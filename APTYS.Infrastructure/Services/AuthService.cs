using APTYS.Core.DTOs;
using APTYS.Core.Entities;
using APTYS.Core.Interfaces;
using APTYS.Infrastructure.Data;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace APTYS.Infrastructure.Services;

public class AuthService : IAuthService
{
    private readonly UserManager<Kullanici> _userManager;
    private readonly SignInManager<Kullanici> _signInManager;
    private readonly IConfiguration _configuration;

    public AuthService(UserManager<Kullanici> userManager, SignInManager<Kullanici> signInManager, IConfiguration configuration)
    {
        _userManager = userManager;
        _signInManager = signInManager;
        _configuration = configuration;
    }

    public async Task<IdentityResult> RegisterAsync(KayitBilgileri kayitBilgileri)
    {
        var kullanici = new Kullanici
        {
            UserName = kayitBilgileri.Email,
            Email = kayitBilgileri.Email,
            AdSoyad = kayitBilgileri.AdSoyad
        };

        var result = await _userManager.CreateAsync(kullanici, kayitBilgileri.Sifre);

        if (result.Succeeded)
        {
            await _userManager.AddToRoleAsync(kullanici, DbInitializer.RoleStudent);
        }

        return result;
    }

    public async Task<string?> LoginAsync(GirisBilgileri girisBilgileri)
    {
        var result = await _signInManager.PasswordSignInAsync(girisBilgileri.Email, girisBilgileri.Sifre, false, false);

        if (!result.Succeeded)
        {
            return null;
        }

        var kullanici = await _userManager.FindByEmailAsync(girisBilgileri.Email);
        if (kullanici == null) return null;

        return await GenerateJwtTokenAsync(kullanici);
    }

    private async Task<string> GenerateJwtTokenAsync(Kullanici kullanici)
    {
        var roller = await _userManager.GetRolesAsync(kullanici);
        var rol = roller.FirstOrDefault() ?? DbInitializer.RoleStudent;

        var claims = new List<Claim>
        {
            new Claim(JwtRegisteredClaimNames.Sub, kullanici.Id),
            new Claim(JwtRegisteredClaimNames.Email, kullanici.Email ?? string.Empty),
            new Claim("FullName", kullanici.AdSoyad),
            new Claim(ClaimTypes.Role, rol),
            new Claim("role", rol),
            new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
        };

        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_configuration["JwtSettings:Key"] ?? ""));
        var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);
        var expiry = DateTime.Now.AddMinutes(double.Parse(_configuration["JwtSettings:DurationInMinutes"] ?? "60"));

        var token = new JwtSecurityToken(
            _configuration["JwtSettings:Issuer"],
            _configuration["JwtSettings:Audience"],
            claims,
            expires: expiry,
            signingCredentials: creds
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}
