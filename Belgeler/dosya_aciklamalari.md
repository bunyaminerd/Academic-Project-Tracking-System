# APTYS — Dosya Açıklamaları

Her dosyanın ne iş yaptığını, sade bir dille anlatan rehber.

---

## Backend — APTYS.Core (Kurallar Katmanı)

Bu katman hiçbir teknik kütüphaneye bağımlı değil. Sadece "sistemde ne var, ne yapılabilir" sorusunu cevaplayıyor.

---

### `Kullanici.cs`

Veritabanındaki **Kullanicilar** tablosunun kod karşılığı. Microsoft'un hazır `IdentityUser` sınıfından türetilmiş. `IdentityUser` zaten Id, UserName, Email, PasswordHash (şifrelenmiş şifre), PhoneNumber gibi alanları sağlıyor. Biz sadece ek olarak **AdSoyad** alanını ekledik.

---

### `Rol.cs`

Veritabanındaki **Roller** tablosunun kod karşılığı. `IdentityRole`'den türetilmiş. Şu an ek alan yok. Mevcut roller: Student (Öğrenci), Advisor (Danışman), Admin (Yönetici).

---

### `KayitBilgileri.cs`

**DTO** = Veri Taşıma Nesnesi. Kullanıcının kayıt formunda girdiği bilgileri frontend'den backend'e taşıyan paket. Bir kargo paketi gibi düşün: içinde ad soyad, email ve şifre var.

- `[Required]` → Bu alan boş bırakılamaz
- `[EmailAddress]` → Geçerli bir email formatı olmalı (@ işareti vs.)
- `[MinLength(6)]` → Şifre en az 6 karakter olmalı
- `[JsonPropertyName("fullName")]` → Frontend `fullName` gönderiyor, biz `AdSoyad` olarak alıyoruz

---

### `GirisBilgileri.cs`

Giriş formundan gelen email ve şifreyi taşıyan DTO. `KayitBilgileri`'nin daha basit hali — sadece email ve şifre var.

---

### `IAuthService.cs`

**Interface** = Arayüz. "Sistemde kayıt olma ve giriş yapma işlemi olmalı" diyor ama **nasıl** yapılacağını söylemiyor. Sadece kuralı tanımlıyor.

Bunu bir iş ilanı gibi düşün: "Kayıt yapabilen ve giriş yapabilen bir servis arıyoruz." İlanı bu katman veriyor, işe başvuran (uygulayan) ise Infrastructure katmanındaki `AuthService.cs` oluyor.

Neden böyle? Çünkü controller sadece bu arayüzü tanıyor. Yarın `AuthService`'i tamamen değiştirsek bile controller hiç değişmek zorunda kalmaz.

---

## Backend — APTYS.Infrastructure (İş Yapan Katman)

Veritabanı erişimi, şifre kontrolü ve JWT token üretimi burada yaşıyor.

---

### `ApplicationDbContext.cs`

Uygulamanın **veritabanıyla konuşma merkezi**. Entity Framework Core, bu sınıfa bakarak hangi tabloların olduğunu ve veritabanına nasıl yazacağını biliyor.

`IdentityDbContext`'ten türetilmiş — yani Identity'nin ihtiyaç duyduğu tüm tablolar otomatik oluşturuluyor.

`OnModelCreating` metodunda tablo isimlerini Türkçeleştiriyoruz. Identity normalde İngilizce isimler verir (`AspNetUsers`, `AspNetRoles` vs.), biz bunları `Kullanicilar`, `Roller` gibi Türkçe isimlere çeviriyoruz.

**Tablolar:**

| Tablo Adı | Ne Tutar |
|---|---|
| `Kullanicilar` | Kayıtlı kullanıcılar |
| `Roller` | Student, Advisor, Admin rolleri |
| `KullaniciRolleri` | Hangi kullanıcı hangi rolde |
| `KullaniciYetkileri` | Kullanıcıya özel yetkiler |
| `RolYetkileri` | Role özel yetkiler |
| `HariciGirisler` | Google, Facebook gibi dış giriş bilgileri |
| `KullaniciTokenlari` | Kullanıcıya ait tokenlar |

---

### `DbInitializer.cs`

Uygulama her başlatıldığında çalışır ve veritabanında olması gereken temel verileri kontrol eder / oluşturur.

**İki iş yapıyor:**

1. **`SeedRolesAsync`** → Student, Advisor, Admin rollerini oluşturur. Zaten varsa tekrar oluşturmaz.

2. **`SeedFirstAdminIfConfiguredAsync`** → `appsettings.json`'da `SeedAdmin:Email` ve `SeedAdmin:Password` tanımlıysa ilk admin kullanıcısını otomatik oluşturur. Ayar yoksa veya kullanıcı zaten varsa hiçbir şey yapmaz.

---

### `AuthService.cs`

`IAuthService` arayüzünün **gerçek uygulaması**. "Kayıt ve giriş nasıl yapılır" sorusunun cevabı bu dosyada.

**Üç ana iş yapıyor:**

1. **`RegisterAsync`** → Frontend'den gelen bilgilerle yeni kullanıcı oluşturur. Şifre otomatik olarak hashlenip (tek yönlü şifrelenip) veritabanına kaydedilir. Başarılıysa "Student" rolü atanır.

2. **`LoginAsync`** → Email ve şifreyi kontrol eder. Doğruysa kullanıcıyı bulur ve JWT token üretir. Yanlışsa `null` döndürür.

3. **`GenerateJwtTokenAsync`** → Giriş yapan kullanıcı için **dijital kimlik kartı** (JWT token) üretir. Token'ın içinde şu bilgiler var:
   - `sub` → Kullanıcının benzersiz ID'si
   - `email` → Email adresi
   - `FullName` → Ad soyad
   - `role` → Rolü (Student, Advisor, Admin)
   - `jti` → Token'ın benzersiz kimliği (tekrar kullanımı engellemek için)

   Token'ın süresi `appsettings.json`'dan okunur (varsayılan 60 dakika). Süresi dolan token ile istek yapılamaz.

---

## Backend — APTYS.API (Dış Dünyaya Açılan Katman)

HTTP isteklerini karşılayan, her şeyi birleştiren katman.

---

### `Program.cs`

Uygulamanın **giriş noktası**. Tüm uygulamayı ayağa kaldırır. Bir restoranın açılış prosedürü gibi: mutfağı hazırla, garsonları ata, menüyü belirle, kapıyı aç.

Sırasıyla şunları yapıyor:

1. **Controller'ları ekle** → İstek karşılayıcılarını aktif et
2. **CORS ayarı** → React farklı adreste çalışıyor, o adresten gelen isteklere izin ver
3. **Veritabanı bağlantısı** → PostgreSQL'e nasıl bağlanılacağını söyle (appsettings.json'dan okur)
4. **Identity ekle** → Microsoft'un hazır kullanıcı yönetim sistemini aktif et
5. **AuthService kaydı** → `IAuthService` arayüzünü `AuthService` ile eşle (Dependency Injection)
6. **JWT doğrulama ayarları** → Gelen token'ların nasıl kontrol edileceğini belirle
7. **Başlangıç verileri** → Rolleri ve (varsa) ilk admin'i oluştur
8. **Middleware sırası** → HTTPS yönlendirme → CORS → Authentication → Authorization → Controller eşleme

---

### `AuthController.cs`

Kullanıcıların "kayıt ol" ve "giriş yap" isteklerini karşılayan **controller**. Bir kapıcı gibi: dışarıdan gelen kişiyi karşılıyor ve içerideki yetkili birime (`AuthService`) yönlendiriyor.

**İki kapısı var:**

| Endpoint | Ne Yapar |
|---|---|
| `POST /api/auth/register` | Yeni hesap oluşturur. Başarılıysa 200 OK, başarısızsa hata mesajları döner. |
| `POST /api/auth/login` | Email/şifre kontrolü yapar. Doğruysa JWT token döner, yanlışsa 401 Unauthorized döner. |

---

### `appsettings.json`

Uygulamanın **ayar dosyası**. Veritabanı adresi, JWT güvenlik anahtarı, token süresi gibi bilgiler burada.

| Ayar | Açıklama |
|---|---|
| `ConnectionStrings:DefaultConnection` | PostgreSQL veritabanı bağlantısı |
| `JwtSettings:Key` | Token imzalama anahtarı |
| `JwtSettings:Issuer` | Token'ı kim oluşturdu |
| `JwtSettings:Audience` | Token kimin için oluşturuldu |
| `JwtSettings:DurationInMinutes` | Token geçerlilik süresi (dakika) |

---

## Frontend — React + TypeScript + Vite

---

### `api.ts`

Frontend'in backend ile nasıl konuşacağını ayarlayan dosya. Axios kütüphanesini kullanarak bir HTTP istemcisi oluşturuyor.

**İki ana iş yapıyor:**
1. Tüm istekleri `http://localhost:5016/api` adresine yönlendirir
2. **Interceptor** ile her istekte JWT token'ı otomatik olarak header'a ekler — böylece her istekte elle token göndermek zorunda kalmıyoruz

---

### `AuthContext.tsx`

Tüm uygulamada "kullanıcı giriş yapmış mı, kimdir" bilgisini merkezi bir yerden yöneten dosya.

React Context kullanıyor — bunu **tüm bileşenlerin erişebildiği ortak bir hafıza** gibi düşün. Login sayfası token'ı buraya kaydeder, Dashboard buradan kullanıcı bilgilerini okur, ProtectedRoute buradan giriş durumunu kontrol eder.

**Ne yapıyor:**
- JWT token'ı `localStorage`'da saklar (tarayıcı kapansa bile giriş durumu korunur)
- Token'ı decode edip (içini açıp) kullanıcı adı, email ve rol bilgilerini çıkarır
- Token süresi dolmuşsa otomatik logout yapar
- `login()` ve `logout()` fonksiyonlarını tüm uygulamaya sağlar

---

### `LoginPage.tsx`

Kullanıcının email ve şifre ile sisteme giriş yaptığı sayfa.

**Akış:** Kullanıcı bilgilerini girer → Backend'e `POST /api/auth/login` gönderilir → Token gelirse `AuthContext`'e kaydeder ve `/dashboard`'a yönlendirir → Hata varsa Türkçe hata mesajı gösterir.

---

### `RegisterPage.tsx`

Yeni kullanıcıların hesap oluşturduğu sayfa. Ad soyad, email ve şifre alır.

**Akış:** Bilgiler girilir → Backend'e `POST /api/auth/register` gönderilir → Başarılıysa `/login`'e yönlendirir → Aynı email varsa veya şifre kuralları tutmazsa Türkçe hata mesajı gösterir.

Not: Tüm yeni kayıtlar **otomatik olarak "Öğrenci" rolünde** oluşturulur.

---

### `ProtectedRoute.tsx`

Giriş yapmamış kullanıcıların korumalı sayfalara (dashboard gibi) erişmesini engelleyen güvenlik geçidi.

- `AuthContext`'ten giriş durumunu kontrol eder
- Giriş yapmışsa → sayfayı gösterir
- Giriş yapmamışsa → `/login`'e yönlendirir

---

### `AuthLayout.tsx`

Login ve Register sayfalarının dış çerçevesi. Üstte APTYS başlığı ve üniversite adı, ortada form, altta footer gösterir. `<Outlet />` React Router'ın "buraya alt sayfayı yerleştir" demesi — hangi adresteyse o sayfayı ortaya koyar.

---

### `DashboardLayout.tsx`

Giriş yaptıktan sonra görünen sayfaların dış çerçevesi. Üst barda APTYS logosu, kullanıcı adı ve "Çıkış" butonu var. Çıkış butonuna basılınca token silinir ve giriş sayfasına yönlendirilir.

---

### `App.tsx`

Uygulamanın **haritası**. Hangi adreste hangi sayfa gösterilecek, burada tanımlı.

| Adres | Ne Gösterilir | Koruma |
|---|---|---|
| `/login` | Giriş formu (AuthLayout içinde) | Yok |
| `/register` | Kayıt formu (AuthLayout içinde) | Yok |
| `/dashboard` | Ana panel (DashboardLayout içinde) | ProtectedRoute ile korunuyor |
| `/` | `/dashboard`'a otomatik yönlendirme | — |

Dashboard içeriğinde: kullanıcının ad, email ve rol bilgilerini gösteren kart + henüz yapılmamış "Proje Başvuru Modülü" için placeholder kart var.

---

### `index.css`

Tüm uygulamanın **stil dosyası**. Akademik bir tema uygulanmış:

- **Renkler:** Navy-gold paleti (koyu lacivert + altın sarısı)
- **Fontlar:** Source Serif 4 (başlıklar) + Inter (gövde metni)
- **Bileşenler:** Kart stili (`.aptys-card`), buton stili (`.aptys-btn`), input stili (`.aptys-input`)
- **Layout'lar:** Auth layout (giriş/kayıt), Dashboard layout (ana panel)

---

### `main.tsx`

React uygulamasını DOM'a bağlayan giriş dosyası. `index.html`'deki `#root` elementine `<App />` bileşenini render eder. `StrictMode` ile geliştirme sırasında ek kontroller aktif edilir.
