# APTYS Veritabanı Analizi

## Genel Bakış

Veritabanında şu anda **7 tablo + 1 EF migration tablosu** bulunuyor. Tamamı ASP.NET Core Identity framework'ünden gelen varsayılan tablolar. Tek özelleştirme `Kullanicilar` tablosuna eklenen `AdSoyad` sütunu.

---

## Tablo Haritası

| # | Tablo Adı | Kaynak | Durum |
|---|-----------|--------|-------|
| 1 | `Kullanicilar` | Identity → `AspNetUsers` | ✅ **Gerekli** — Ana kullanıcı tablosu |
| 2 | `Roller` | Identity → `AspNetRoles` | ✅ **Gerekli** — Student/Advisor/Admin rolleri |
| 3 | `KullaniciRolleri` | Identity → `AspNetUserRoles` | ✅ **Gerekli** — Kullanıcı-rol N:N ilişkisi |
| 4 | `KullaniciYetkileri` | Identity → `AspNetUserClaims` | ⚠️ **Şu an boş** — Kullanılmıyor |
| 5 | `RolYetkileri` | Identity → `AspNetRoleClaims` | ⚠️ **Şu an boş** — Kullanılmıyor |
| 6 | `HariciGirisler` | Identity → `AspNetUserLogins` | ⚠️ **Şu an boş** — Kullanılmıyor |
| 7 | `KullaniciTokenlari` | Identity → `AspNetUserTokens` | ⚠️ **Şu an boş** — Kullanılmıyor |
| 8 | `__EFMigrationsHistory` | EF Core | 🔧 Sistem tablosu — dokunulmamalı |

---

## Detaylı Tablo Analizi

### ✅ 1. `Kullanicilar` — ANA TABLO

**Neden var:** Tüm sistemin temel taşı. Her kullanıcı (öğrenci, danışman, admin) burada.

| Sütun | Kullanılıyor mu? | Değerlendirme |
|-------|:-:|---|
| `Id` | ✅ | PK (GUID string). JWT token'da `sub` claim olarak kullanılıyor |
| `AdSoyad` | ✅ | **Sizin eklediğiniz alan.** JWT'de `FullName` claim'i olarak kullanılıyor |
| `UserName` | ✅ | Email ile aynı değere set ediliyor (`RegisterAsync`'te) |
| `NormalizedUserName` | ✅ | Identity otomatik doldurur. Login sırasında arama için kullanılır |
| `Email` | ✅ | Kayıt, giriş ve JWT claim'i için aktif |
| `NormalizedEmail` | ✅ | `FindByEmailAsync` aramaları için Identity kullanır |
| `EmailConfirmed` | ⚠️ | Sadece seed admin'de `true` yapılıyor. Normal kayıtta kontrol **yok** |
| `PasswordHash` | ✅ | Şifre hash'i, Identity tarafından yönetilir |
| `SecurityStamp` | ✅ | Şifre/güvenlik değişikliklerinde token'ları geçersiz kılar |
| `ConcurrencyStamp` | ✅ | Eşzamanlı güncelleme koruması (Identity otomatik) |
| `PhoneNumber` | ❌ | **Kullanılmıyor.** Hiçbir yerde set edilmiyor |
| `PhoneNumberConfirmed` | ❌ | **Kullanılmıyor** |
| `TwoFactorEnabled` | ❌ | **Kullanılmıyor.** 2FA implementasyonu yok |
| `LockoutEnd` | ⚠️ | `PasswordSignInAsync`'te `lockoutOnFailure: false` — devre dışı |
| `LockoutEnabled` | ⚠️ | Lockout mekanizması devre dışı bırakılmış |
| `AccessFailedCount` | ⚠️ | Lockout kapalı olduğu için pratikte anlamsız |

> **Sonuç:** 15 sütunun 8'i aktif kullanılıyor, 4'ü Identity altyapısı için var ama devre dışı, 3'ü hiç kullanılmıyor. Ancak bunlar `IdentityUser`'dan geldiği için **silinmemeli** — ileride 2FA, lockout gibi özellikler eklenebilir.

---

### ✅ 2. `Roller`

**Neden var:** Student/Advisor/Admin rol tanımlarını tutar. `DbInitializer` ile seed ediliyor.

| Sütun | Değerlendirme |
|-------|---|
| `Id` | GUID string PK |
| `Name` | "Student", "Advisor", "Admin" |
| `NormalizedName` | "STUDENT", "ADVISOR", "ADMIN" — arama için |
| `ConcurrencyStamp` | Identity otomatik |

> **Sonuç:** 4 sütun, hepsi gerekli. Sorun yok.

---

### ✅ 3. `KullaniciRolleri`

**Neden var:** Bir kullanıcının hangi role sahip olduğunu tutar. `RegisterAsync`'te otomatik olarak "Student" atanıyor.

| Sütun | Değerlendirme |
|-------|---|
| `UserId` | → `Kullanicilar.Id` FK |
| `RoleId` | → `Roller.Id` FK |

> **Sonuç:** Kesinlikle gerekli. RBAC (role-based access control) bu tabloya dayanıyor.

---

### ⚠️ 4. `KullaniciYetkileri` (User Claims)

**Neden var:** Kullanıcıya özel claim'ler (departman, izinler vb.) tutar.

**Mevcut kullanım: YOK.** Kodda hiçbir yerde `UserManager.AddClaimAsync` veya benzeri bir çağrı yok. Roller zaten `KullaniciRolleri` üzerinden yönetiliyor.

> **Değerlendirme:** Şu an **gereksiz** ama silmeyin. Faz 3'te departman bilgisi, proje izinleri gibi şeyler eklenirse lazım olabilir. Identity framework'ünün parçası olduğu için tablonun varlığı zararsız.

---

### ⚠️ 5. `RolYetkileri` (Role Claims)

**Neden var:** Bir role ait claim'leri tutar (örn: "Advisor" rolüne "CanApproveProject" yetkisi atamak).

**Mevcut kullanım: YOK.** Kodda rol claim'i eklenmemiş.

> **Değerlendirme:** Şu an **gereksiz**. Faz 3'te rol bazlı ince tanecikli yetkilendirme (fine-grained permissions) gerekirse kullanılabilir.

---

### ⚠️ 6. `HariciGirisler` (External Logins)

**Neden var:** Google, Microsoft gibi 3rd-party login bilgilerini tutar.

**Mevcut kullanım: YOK.** Sistemde sadece email/şifre ile giriş var. OAuth entegrasyonu yok.

> **Değerlendirme:** **Gereksiz.** Üniversite SSO veya Google login planlı değilse bu tablo hiçbir zaman dolmayacak. Ancak Identity framework'ünün parçası olduğu için silmek riskli ve gereksiz — boş tablo olarak bırakın.

---

### ⚠️ 7. `KullaniciTokenlari`

**Neden var:** Şifre sıfırlama, email doğrulama gibi işlemler için geçici token'lar tutar.

**Mevcut kullanım: KISMI.** Email doğrulama ve şifre sıfırlama akışı henüz implementasyon edilmemiş. Ancak Identity altyapısı bu tabloyu otomatik kullanabilir.

> **Değerlendirme:** Şifre sıfırlama özelliği eklendiğinde aktif olacak. Bırakın.

---

## Kritik Bulgular ve Öneriler

### 🔴 Güvenlik Sorunları

1. **`appsettings.json`'da açık şifre ve connection string var**
   - DB şifresi (`Bnymn555`) ve JWT secret key açık metin olarak kayıtlı
   - **Öneri:** `.gitignore`'a `appsettings.json` ekleyin, `appsettings.Development.json` veya User Secrets kullanın

2. **EmailConfirmed kontrol edilmiyor**
   - Kullanıcı kayıt oluyor ama email doğrulaması yapılmıyor
   - Herhangi biri sahte email ile kayıt olabilir

3. **Lockout devre dışı**
   - `PasswordSignInAsync(... lockoutOnFailure: false)` — brute force koruması yok

### 🟡 Tasarım Notları

4. **Id tipi `string` (GUID)**
   - Identity varsayılanı. Performans açısından `int` veya `long` daha iyi olurdu ama değiştirmek büyük refactor gerektirir. Mevcut haliyle sorun yok.

5. **Tablo isimleri Türkçe, sütun isimleri İngilizce**
   - `Kullanicilar.UserName`, `Kullanicilar.Email` vs. — tutarsız ama işlevsel sorun yok
   - **Öneri:** Bilinçli bir tercihse tutarlı olun; proje raporunda bunu "Türkçe tablo adı tercihi" olarak belirtebilirsiniz

6. **`UserName = Email` yapılıyor**
   - `RegisterAsync`'te `UserName` alanı email ile aynı yapılıyor
   - Bu durumda `UserName` sütunu pratikte redundant, ama Identity framework buna ihtiyaç duyuyor

### 🟢 İyi Yapılanlar

7. **Seed data düzgün yapılmış** — Roller uygulama başlangıcında otomatik oluşturuluyor
8. **Clean Architecture** — DbContext ve servisler doğru katmanda
9. **Türkçe tablo adlandırma** — `OnModelCreating`'te düzgün eşlenmiş

---

## Faz 3 İçin Veritabanı Önerileri

Proje yönetimi modülü eklenirken şu tablolar gerekecek:

| Önerilen Tablo | Açıklama |
|---|---|
| `Projeler` | Proje başlık, açıklama, teknoloji, durum, oluşturma tarihi |
| `ProjeBasvurulari` | Öğrenci → Proje başvurusu (durum: Bekliyor/Onaylandı/Reddedildi) |
| `ProjeDanismanlari` | Proje-Danışman ilişkisi (N:N veya 1:N) |

Bu tablolar `APTYS.Core/Entities` içinde yeni entity'ler olarak tanımlanmalı ve `ApplicationDbContext`'e `DbSet` olarak eklenmelidir.
