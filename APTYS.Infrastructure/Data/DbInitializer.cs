using APTYS.Core.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace APTYS.Infrastructure.Data;

public static class DbInitializer
{
    public const string RoleStudent = "Student";
    public const string RoleAdvisor = "Advisor";
    public const string RoleAdmin = "Admin";

    public static async Task SeedRolesAsync(IServiceProvider serviceProvider)
    {
        var roleManager = serviceProvider.GetRequiredService<RoleManager<Rol>>();

        var roles = new[] { RoleStudent, RoleAdvisor, RoleAdmin };

        foreach (var roleName in roles)
        {
            if (!await roleManager.RoleExistsAsync(roleName))
            {
                await roleManager.CreateAsync(new Rol { Name = roleName });
            }
        }
    }

    /// <summary>
    /// Opsiyonel: appsettings.json'da SeedAdmin:Email ve SeedAdmin:Password tanımlanırsa
    /// ilk admin kullanıcısı oluşturulur. Sadece kullanıcı yoksa çalışır.
    /// </summary>
    public static async Task SeedFirstAdminIfConfiguredAsync(IServiceProvider serviceProvider)
    {
        var config = serviceProvider.GetRequiredService<IConfiguration>();
        var email = config["SeedAdmin:Email"];
        var password = config["SeedAdmin:Password"];

        if (string.IsNullOrEmpty(email) || string.IsNullOrEmpty(password))
            return;

        var userManager = serviceProvider.GetRequiredService<UserManager<Kullanici>>();
        var kullanici = await userManager.FindByEmailAsync(email);
        if (kullanici != null)
            return;

        kullanici = new Kullanici
        {
            UserName = email,
            Email = email,
            AdSoyad = "Sistem Yöneticisi",
            EmailConfirmed = true
        };

        var result = await userManager.CreateAsync(kullanici, password);
        if (result.Succeeded)
        {
            await userManager.AddToRoleAsync(kullanici, RoleAdmin);
        }
    }
}
