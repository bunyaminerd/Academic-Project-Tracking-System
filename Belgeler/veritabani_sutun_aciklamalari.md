# APTYS Veritabanı Sütun Açıklamaları

Bu belge, APTYS projesinde kullanılan ASP.NET Core Identity tablolarındaki her sütunun amacını açıklamaktadır.

---

## 1. Kullanicilar (Kullanıcılar)

Kullanıcı hesap bilgilerini tutar.

| Sütun | Tip | Açıklama |
|-------|-----|----------|
| **Id** | string | Kullanıcının benzersiz kimliği (GUID). Birincil anahtar. |
| **AdSoyad** | string | Kullanıcının tam adı. Uygulamamıza özel eklenen alan. |
| **UserName** | string | Giriş için kullanılan kullanıcı adı. APTYS’te genelde e-posta ile aynı. |
| **NormalizedUserName** | string | Arama ve karşılaştırma için büyük/küçük harf duyarsız kullanıcı adı. Örn: "AHMET@MAIL.COM" |
| **Email** | string | E-posta adresi. Kayıt ve iletişim için kullanılır. |
| **NormalizedEmail** | string | Arama ve benzersizlik kontrolü için normalize edilmiş e-posta. |
| **EmailConfirmed** | bool | E-posta doğrulandı mı? True: onaylı, False: henüz doğrulanmadı. |
| **PasswordHash** | string | Şifrenin güvenli hash değeri. Düz metin şifre saklanmaz. |
| **SecurityStamp** | string | Hesap güvenliği için değişen damga. Şifre değişince güncellenir, eski oturumlar geçersiz olur. |
| **ConcurrencyStamp** | string | Eşzamanlılık kontrolü. Aynı anda güncelleme çakışmalarını engellemek için kullanılır. |
| **PhoneNumber** | string | Telefon numarası. İsteğe bağlı. |
| **PhoneNumberConfirmed** | bool | Telefon numarası doğrulandı mı? |
| **TwoFactorEnabled** | bool | İki aşamalı doğrulama (2FA) aktif mi? |
| **LockoutEnd** | DateTimeOffset? | Hesap kilit bitiş zamanı. Belirlenen süre dolana kadar giriş engellenir. |
| **LockoutEnabled** | bool | Hesapla ilgili kilit mekanizması kullanılıyor mu? |
| **AccessFailedCount** | int | Arka arkaya başarısız giriş sayısı. Belirli bir değeri aşınca hesap kilitlenebilir. |

---

## 2. Roller

Sistemdeki rol tanımlarını tutar (Örn: Öğrenci, Danışman, Admin).

| Sütun | Tip | Açıklama |
|-------|-----|----------|
| **Id** | string | Rolün benzersiz kimliği (GUID). Birincil anahtar. |
| **Name** | string | Rol adı. Örn: "Student", "Advisor", "Admin". |
| **NormalizedName** | string | Arama ve karşılaştırma için normalize edilmiş rol adı. Örn: "STUDENT" |
| **ConcurrencyStamp** | string | Eşzamanlılık kontrolü; rol bilgisinin güncel olup olmadığını kontrol etmek için. |

---

## 3. KullaniciRolleri

Kullanıcı ile rol arasındaki çoktan-çoğa ilişki.

| Sütun | Tip | Açıklama |
|-------|-----|----------|
| **UserId** | string | Kullanicilar tablosundaki kullanıcı Id’si. Bir kullanıcıyı işaret eder. |
| **RoleId** | string | Roller tablosundaki rol Id’si. Bir rolü işaret eder. |

Her satır, “bu kullanıcı bu role sahip” bilgisini tutar. Bir kullanıcının birden fazla rolü olabilir.

---

## 4. KullaniciYetkileri (User Claims)

Kullanıcıya özel ek nitelikleri (claim) tutar. Örn: doğum tarihi, departman, özel izinler.

| Sütun | Tip | Açıklama |
|-------|-----|----------|
| **Id** | int | Kaydın benzersiz kimliği. Otomatik artan. |
| **UserId** | string | Hangi kullanıcıya ait olduğu. |
| **ClaimType** | string | Yetki/nitelik tipi. Örn: "Department", "Permission". |
| **ClaimValue** | string | Yetki/nitelik değeri. Örn: "Bilgisayar Mühendisliği". |

JWT token içine claim olarak eklenebilir; yetkilendirme kararlarında kullanılır.

---

## 5. RolYetkileri (Role Claims)

Role özel ek nitelikleri (claim) tutar. Role atanan tüm kullanıcılar bu claim’lere sahip olur.

| Sütun | Tip | Açıklama |
|-------|-----|----------|
| **Id** | int | Kaydın benzersiz kimliği. Otomatik artan. |
| **RoleId** | string | Hangi role ait olduğu. |
| **ClaimType** | string | Yetki/nitelik tipi. Örn: "CanApproveProject". |
| **ClaimValue** | string | Yetki/nitelik değeri. |

Rol tabanlı yetkilendirme ile birlikte kullanılır.

---

## 6. HariciGirisler (External Logins)

Google, Microsoft vb. harici sağlayıcılarla giriş bilgilerini tutar.

| Sütun | Tip | Açıklama |
|-------|-----|----------|
| **LoginProvider** | string | Sağlayıcı adı. Örn: "Google", "Microsoft". |
| **ProviderKey** | string | Sağlayıcıdaki kullanıcı kimliği. |
| **ProviderDisplayName** | string | Kullanıcıya gösterilecek sağlayıcı adı. |
| **UserId** | string | Bu harici hesabın bağlı olduğu Kullanicilar.Id. |

APTYS şu an sadece e-posta/şifre kullanıyorsa bu tablo boş kalır; ileride sosyal giriş eklenirse kullanılır.

---

## 7. KullaniciTokenlari

Parola sıfırlama, e-posta doğrulama vb. işlemler için geçici token’ları tutar.

| Sütun | Tip | Açıklama |
|-------|-----|----------|
| **UserId** | string | Token’ın ait olduğu kullanıcı. |
| **LoginProvider** | string | Token türü/sağlayıcısı. Örn: "Default" veya "Google". |
| **Name** | string | Token amaç adı. Örn: "ResetPassword", "EmailConfirmation". |
| **Value** | string | Token değeri (genelde şifrelenmiş veya hash’lenmiş). |

Şifre sıfırlama linkinde kullanılan token burada saklanabilir.

---

## 8. __EFMigrationsHistory

Entity Framework Core migration geçmişi. Hangi migration’ların uygulandığını kaydeder.

| Sütun | Tip | Açıklama |
|-------|-----|----------|
| **MigrationId** | string | Migration’ın adı. Örn: "20260227001600_IlkKurulum". |
| **ProductVersion** | string | EF Core sürümü. Örn: "10.0.3". |

Bu tabloya elle müdahale etmemeniz önerilir; migration yönetimi EF Core tarafından yapılır.

---

## Tablo İlişki Özeti

```
Kullanicilar ──┬── KullaniciRolleri ─── Roller
               ├── KullaniciYetkileri
               ├── HariciGirisler
               ├── KullaniciTokenlari
               └── (diğer kullanıcı tabloları)

Roller ────────┴── RolYetkileri
```

---

*APTYS - Akademik Proje Takip ve Yönetim Sistemi*
