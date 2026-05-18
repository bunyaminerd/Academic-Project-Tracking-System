using APTYS.Core.Interfaces;
using APTYS.Infrastructure.Services;
using APTYS.Core.Entities;
using APTYS.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp",
        builder => builder
            .WithOrigins("http://localhost:5173", "http://localhost:5174")
            .AllowAnyMethod()
            .AllowAnyHeader()
            .AllowCredentials());
});

builder.Services.AddDbContext<APTYS.Infrastructure.Data.ApplicationDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddIdentity<APTYS.Core.Entities.Kullanici, APTYS.Core.Entities.Rol>()
    .AddEntityFrameworkStores<APTYS.Infrastructure.Data.ApplicationDbContext>();

builder.Services.AddScoped<APTYS.Core.Interfaces.IAuthService, APTYS.Infrastructure.Services.AuthService>();
builder.Services.AddScoped<APTYS.Core.Interfaces.IBasvuruService, APTYS.Infrastructure.Services.BasvuruService>();
builder.Services.AddScoped<APTYS.Core.Interfaces.IRaporService, APTYS.Infrastructure.Services.RaporService>();
builder.Services.AddScoped<APTYS.Core.Interfaces.IProjeGorevService, APTYS.Infrastructure.Services.ProjeGorevService>();
builder.Services.AddScoped<APTYS.Core.Interfaces.IRaporTalebiService, APTYS.Infrastructure.Services.RaporTalebiService>();
builder.Services.AddScoped<APTYS.Core.Interfaces.IDosyaService, APTYS.Infrastructure.Services.DosyaService>();
builder.Services.AddScoped<APTYS.Core.Interfaces.IGeriBildirimService, APTYS.Infrastructure.Services.GeriBildirimService>();
builder.Services.AddScoped<APTYS.Core.Interfaces.IBildirimService, APTYS.Infrastructure.Services.BildirimService>();
builder.Services.AddScoped<APTYS.Core.Interfaces.IEpostaService, APTYS.Infrastructure.Services.EpostaService>();
builder.Services.AddScoped<APTYS.Core.Interfaces.IDanismanDuyuruService, APTYS.Infrastructure.Services.DanismanDuyuruService>();
builder.Services.AddScoped<APTYS.Core.Interfaces.IDogrudanMesajService, APTYS.Infrastructure.Services.DogrudanMesajService>();

builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = Microsoft.AspNetCore.Authentication.JwtBearer.JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = Microsoft.AspNetCore.Authentication.JwtBearer.JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new Microsoft.IdentityModel.Tokens.TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,
        ValidIssuer = builder.Configuration["JwtSettings:Issuer"],
        ValidAudience = builder.Configuration["JwtSettings:Audience"],
        IssuerSigningKey = new Microsoft.IdentityModel.Tokens.SymmetricSecurityKey(
            System.Text.Encoding.UTF8.GetBytes(builder.Configuration["JwtSettings:Key"] ?? "InitialKeyForDevelopmentOnly_MakeItStronger!"))
    };
});

builder.Services.AddAuthorization();

var app = builder.Build();

// Seed roles on startup
using (var scope = app.Services.CreateScope())
{
    var services = scope.ServiceProvider;
    try
    {
        await APTYS.Infrastructure.Data.DbInitializer.SeedRolesAsync(services);
        await APTYS.Infrastructure.Data.DbInitializer.SeedFirstAdminIfConfiguredAsync(services);
    }
    catch (Exception ex)
    {
        var logger = services.GetRequiredService<ILogger<Program>>();
        logger.LogError(ex, "An error occurred while seeding the database.");
    }
}

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.UseCors("AllowReactApp");

app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();

await app.RunAsync();
