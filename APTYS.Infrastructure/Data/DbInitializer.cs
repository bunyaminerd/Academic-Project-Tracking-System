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

        System.Console.WriteLine($"[SeedAdmin] Checking seeding config. Email: '{email}', Password length: {(password != null ? password.Length.ToString() : "null")}");

        if (string.IsNullOrEmpty(email) || string.IsNullOrEmpty(password))
        {
            System.Console.WriteLine("[SeedAdmin] Seeding credentials are empty. Skipping.");
            return;
        }

        var userManager = serviceProvider.GetRequiredService<UserManager<Kullanici>>();
        var kullanici = await userManager.FindByEmailAsync(email);
        if (kullanici != null)
        {
            System.Console.WriteLine($"[SeedAdmin] User with email '{email}' already exists. Skipping.");
            return;
        }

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
            System.Console.WriteLine($"[SeedAdmin] Admin user '{email}' successfully seeded.");
        }
        else
        {
            System.Console.WriteLine($"[SeedAdmin] Failed to create admin user '{email}'. Errors: {string.Join(", ", result.Errors.Select(e => e.Description))}");
        }
    }
}
