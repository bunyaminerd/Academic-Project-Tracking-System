using APTYS.Core.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace APTYS.Infrastructure.Data;

public class ApplicationDbContext : IdentityDbContext<Kullanici, Rol, string>
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options)
    {
    }

    public DbSet<ProjeBasvurusu> ProjeBasvurulari => Set<ProjeBasvurusu>();
    public DbSet<HaftalikRapor> HaftalikRaporlar => Set<HaftalikRapor>();
    public DbSet<ProjeGorev> ProjeGorevler => Set<ProjeGorev>();
    public DbSet<RaporTalebi> RaporTalepleri => Set<RaporTalebi>();
    public DbSet<ProjeDosyasi> ProjeDosyalari => Set<ProjeDosyasi>();
    public DbSet<DanismanGeriBildirimi> DanismanGeriBildirimleri => Set<DanismanGeriBildirimi>();
    public DbSet<DanismanDuyurusu> DanismanDuyurulari => Set<DanismanDuyurusu>();
    public DbSet<Bildirim> Bildirimler => Set<Bildirim>();
    public DbSet<DogrudanMesaj> DogrudanMesajlar => Set<DogrudanMesaj>();
    public DbSet<SistemAyar> SistemAyarlari => Set<SistemAyar>();
    public DbSet<DanismanProjeKonusu> DanismanProjeKonulari => Set<DanismanProjeKonusu>();
    public DbSet<SistemDuyuru> SistemDuyurular => Set<SistemDuyuru>();
    public DbSet<ProjeNotu> ProjeNotlari => Set<ProjeNotu>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        builder.Entity<Kullanici>().ToTable("Kullanicilar");
        builder.Entity<Rol>().ToTable("Roller");
        builder.Entity<IdentityUserRole<string>>().ToTable("KullaniciRolleri");
        builder.Entity<IdentityUserClaim<string>>().ToTable("KullaniciYetkileri");
        builder.Entity<IdentityRoleClaim<string>>().ToTable("RolYetkileri");
        builder.Entity<IdentityUserLogin<string>>().ToTable("HariciGirisler");
        builder.Entity<IdentityUserToken<string>>().ToTable("KullaniciTokenlari");

        builder.Entity<ProjeBasvurusu>(entity =>
        {
            entity.ToTable("ProjeBasvurulari");

            entity.HasOne(b => b.Ogrenci)
                .WithMany()
                .HasForeignKey(b => b.OgrenciId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.HasOne(b => b.Danisman)
                .WithMany()
                .HasForeignKey(b => b.DanismanId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.HasOne(b => b.DanismanProjeKonusu)
                .WithMany()
                .HasForeignKey(b => b.DanismanProjeKonusuId)
                .OnDelete(DeleteBehavior.SetNull);
        });

        builder.Entity<DanismanProjeKonusu>(entity =>
        {
            entity.ToTable("DanismanProjeKonulari");

            entity.HasOne(p => p.Danisman)
                .WithMany()
                .HasForeignKey(p => p.DanismanId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        builder.Entity<SistemAyar>(entity =>
        {
            entity.ToTable("SistemAyarlari");
            
            entity.HasIndex(s => s.Anahtar).IsUnique();
        });

        builder.Entity<SistemDuyuru>(entity =>
        {
            entity.ToTable("SistemDuyurular");
        });

        builder.Entity<ProjeNotu>(entity =>
        {
            entity.ToTable("ProjeNotlari");

            entity.HasOne(n => n.Ogrenci)
                .WithMany()
                .HasForeignKey(n => n.OgrenciId)
                .OnDelete(DeleteBehavior.Cascade);

            entity.HasOne(n => n.Yazan)
                .WithMany()
                .HasForeignKey(n => n.YazanId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.HasIndex(n => new { n.OgrenciId, n.OlusturulmaTarihi });
        });

        builder.Entity<HaftalikRapor>(entity =>
        {
            entity.ToTable("HaftalikRaporlar");

            entity.HasOne(r => r.Ogrenci)
                .WithMany()
                .HasForeignKey(r => r.OgrenciId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.HasOne(r => r.Basvuru)
                .WithMany()
                .HasForeignKey(r => r.BasvuruId)
                .OnDelete(DeleteBehavior.Cascade);

            entity.HasIndex(r => new { r.OgrenciId, r.HaftaNo }).IsUnique();
        });

        builder.Entity<ProjeGorev>(entity =>
        {
            entity.ToTable("ProjeGorevler");

            entity.HasOne(g => g.Ogrenci)
                .WithMany()
                .HasForeignKey(g => g.OgrenciId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.HasOne(g => g.Basvuru)
                .WithMany()
                .HasForeignKey(g => g.BasvuruId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        builder.Entity<RaporTalebi>(entity =>
        {
            entity.ToTable("RaporTalepleri");

            entity.HasOne(t => t.Danisman)
                .WithMany()
                .HasForeignKey(t => t.DanismanId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.HasOne(t => t.Ogrenci)
                .WithMany()
                .HasForeignKey(t => t.OgrenciId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.HasOne(t => t.Basvuru)
                .WithMany()
                .HasForeignKey(t => t.BasvuruId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        builder.Entity<ProjeDosyasi>(entity =>
        {
            entity.ToTable("ProjeDosyalari");

            entity.HasOne(d => d.Ogrenci)
                .WithMany()
                .HasForeignKey(d => d.OgrenciId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.HasOne(d => d.Basvuru)
                .WithMany()
                .HasForeignKey(d => d.BasvuruId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        builder.Entity<DanismanGeriBildirimi>(entity =>
        {
            entity.ToTable("DanismanGeriBildirimleri");

            entity.HasOne(g => g.Danisman)
                .WithMany()
                .HasForeignKey(g => g.DanismanId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.HasOne(g => g.Ogrenci)
                .WithMany()
                .HasForeignKey(g => g.OgrenciId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.HasOne(g => g.Rapor)
                .WithMany()
                .HasForeignKey(g => g.RaporId)
                .OnDelete(DeleteBehavior.Cascade);

            // Her rapora yalnızca bir geri bildirim
            entity.HasIndex(g => g.RaporId).IsUnique();
        });

        builder.Entity<Bildirim>(entity =>
        {
            entity.ToTable("Bildirimler");

            entity.HasOne(b => b.Kullanici)
                .WithMany()
                .HasForeignKey(b => b.KullaniciId)
                .OnDelete(DeleteBehavior.Cascade);

            entity.HasIndex(b => new { b.KullaniciId, b.Okundu });
        });

        builder.Entity<DanismanDuyurusu>(entity =>
        {
            entity.ToTable("DanismanDuyurulari");

            entity.HasOne(d => d.Danisman)
                .WithMany()
                .HasForeignKey(d => d.DanismanId)
                .OnDelete(DeleteBehavior.Restrict);
        });

        builder.Entity<DogrudanMesaj>(entity =>
        {
            entity.ToTable("DogrudanMesajlar");

            entity.HasOne(m => m.Gonderen)
                .WithMany()
                .HasForeignKey(m => m.GonderenId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.HasOne(m => m.Alici)
                .WithMany()
                .HasForeignKey(m => m.AliciId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.HasOne(m => m.Basvuru)
                .WithMany()
                .HasForeignKey(m => m.BasvuruId)
                .OnDelete(DeleteBehavior.Cascade);

            entity.HasIndex(m => new { m.GonderenId, m.AliciId, m.OlusturulmaTarihi });
            entity.HasIndex(m => new { m.AliciId, m.Okundu });
        });
    }
}
