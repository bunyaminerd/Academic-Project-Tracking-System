# Akademik Proje Takip ve Yönetim Sistemi (APTYS) - Teknik Gelişim Raporu

**Tarih:** 12 Şubat 2026
**Durum:** Faz 1 (Altyapı) ve Faz 2 (Kimlik Doğrulama) Tamamlandı
**Yazar:** APTYS Geliştirme Ekibi

---

## 1. Yönetici Özeti
Bu rapor, üniversite ortamında yürütülen bitirme projeleri ve tez süreçlerinin dijitalleştirilmesi amacıyla geliştirilen **APTYS (Akademik Proje Takip ve Yönetim Sistemi)** projesinin teknik altyapısını ve geliştirme süreçlerini detaylandırmaktadır. Proje, modern yazılım mühendisliği prensipleri, temiz mimari (Clean Architecture) ve yüksek güvenlik standartları gözetilerek tasarlanmıştır. Şu ana kadar sistemin çekirdek mimarisi kurulmuş ve güvenli kimlik doğrulama modülü başarıyla entegre edilmiştir.

---

## 2. Mimari Tasarım ve Metodoloji

Projenin sürdürülebilirliği, test edilebilirliği ve ölçeklenebilirliği açısından **Clean Architecture (Temiz Mimari)** ve **Domain-Driven Design (DDD)** yaklaşımları benimsenmiştir. Bu mimari, sistemin iş kurallarını (Business Logic) dış dünyadan (Veritabanı, UI, Frameworks) tamamen izole eder.

### 2.1. Katmanlı Mimari Yapısı

Sistem, bağımlılıkların yönü içe doğru olacak şekilde tasarlanmıştır.

```mermaid
graph TD
    API[API Katmanı (Presentation)] --> Core[Core Katmanı (Domain & Application)]
    Infra[Infrastructure Katmanı (Data & Services)] --> Core
    API --> Infra
```

#### A. Core Katmanı (Çekirdek)
Projenin kalbidir ve hiçbir dış kütüphaneye veya teknolojiye bağımlı değildir.
-   **Varlıklar (Entities):** Veritabanı tablolarına karşılık gelen temel sınıflar (`AppUser`, `AppRole`, `Project`).
-   **Arayüzler (Interfaces):** `IAuthService` gibi iş mantığını tanımlayan sözleşmeler.
-   **DTOs (Data Transfer Objects):** `LoginDto`, `RegisterDto` gibi veri taşıma nesneleri.

#### B. Infrastructure Katmanı (Altyapı)
Core katmanında tanımlanan soyutlamaların (interfaces) somutlaştırıldığı yerdir.
-   **Veri Erişimi:** `EntityFramework Core` kullanılarak veritabanı işlemleri (`ApplicationDbContext`) burada yönetilir.
-   **Identity Implementasyonu:** `UserManager` ve `SignInManager` kullanılarak `AuthService` burada kodlanmıştır.
-   **Migrations:** Veritabanı şema değişiklikleri burada takip edilir.

#### C. API Katmanı (Sunum)
Dış dünya ile iletişim kuran RESTful servisidir.
-   **Controllers:** Gelen HTTP isteklerini karşılar, ilgili servislere yönlendirir ve JSON formatında cevap döner (`AuthController`).
-   **Program.cs:** Bağımlılıkların (DI Container) yapılandırıldığı ve Middleware (CORS, Auth) ayarlarının yapıldığı giriş noktasıdır.

---

## 3. Teknoloji Yığını ve Seçim Kriterleri

Projede kullanılan teknolojiler, endüstri standartları ve performans gereksinimleri dikkate alınarak seçilmiştir.

| Teknoloji | Kullanım Alanı | Seçim Nedeni |
| :--- | :--- | :--- |
| **.NET 8/10** | Backend Framework | Yüksek performans, Tip güvenliği (Type-safety), Güçlü ekosistem. |
| **PostgreSQL** | Veritabanı | Açık kaynak, ACID uyumluluğu, JSON desteği ve yüksek güvenilirlik. |
| **Entity Framework Core** | ORM | SQL yazmadan veritabanı yönetimi (Code-First), LINQ desteği. |
| **React (Vite)** | Frontend Kütüphanesi | Bileşen tabanlı yapı, Virtual DOM ile yüksek UI performansı. |
| **TypeScript** | Programlama Dili | Statik tip kontrolü ile runtime hatalarını minimize etme. |
| **JWT** | Güvenlik | Stateless (durumsuz) kimlik doğrulama, ölçeklenebilirlik. |

---

## 4. Faz 1: Altyapı Kurulumu (Detaylı Analiz)

### 4.1. Veritabanı Tasarımı
PostgreSQL üzerinde ilişkisel bir veri modeli kurgulanmıştır.
-   **AspNetUsers:** Kullanıcı temel bilgileri (Email, PasswordHash, SecurityStamp).
-   **AspNetRoles:** Kullanıcı rolleri (Student, Advisor, Admin).
-   **AspNetUserRoles:** Çoka-çok ilişki tablosu.

*Code-First Yaklaşımı:* Veritabanı tabloları manuel olarak değil, C# sınıfları (`Entity`) üzerinden `Migration` komutları ile oluşturulmuştur. Bu, veritabanı şemasının versiyonlanabilmesini sağlar.

### 4.2. Dependency Injection (Bağımlılık Enjeksiyonu)
Sistemdeki modüllerin birbirine sıkı sıkıya bağlı olmamasını sağlamak için ASP.NET Core'un yerleşik DI mekanizması kullanılmıştır.
-   `IAuthService` arayüzü, `Program.cs` içerisinde `AuthService` sınıfı ile eşleştirilmiştir (`AddScoped`). Bu sayede `AuthController` sınıfı, `AuthService`'in somut implementasyonunu bilmek zorunda kalmaz, sadece arayüzü tanır.

---

## 5. Faz 2: Kimlik Doğrulama ve Güvenlik Modülü

Sistemin en kritik parçalarından biri olan güvenlik modülü, modern web standartlarına (OAuth2/OpenID Connect esintili) uygun olarak tasarlanmıştır.

### 5.1. JSON Web Token (JWT) Akışı
Sistem "Session" (Oturum) bazlı değil, "Token" bazlı çalışmaktadır.

```mermaid
sequenceDiagram
    participant User as Kullanıcı (Frontend)
    participant API as Backend API
    participant DB as Veritabanı

    User->>API: POST /api/auth/login (Email, Şifre)
    API->>DB: Kullanıcıyı ve Şifreyi Doğrula
    alt Bilgiler Doğru
        DB-->>API: Kullanıcı Bilgileri
        API->>API: JWT Token Üret (Claims: ID, Email, Role)
        API-->>User: 200 OK + Token
    else Hatalı Bilgi
        API-->>User: 401 Unauthorized
    end
    
    Note over User, API: Sonraki İstekler
    User->>API: GET /api/dashboard (Header: Authorization Bearer Token)
    API->>API: Token İmzasını ve Süresini Doğrula
    API-->>User: 200 OK (Veri)
```

1.  **Token Üretimi:** Kullanıcı başarılı giriş yaptığında; sunucu, gizli bir anahtar (`Secret Key`) ile şifrelenmiş bir string (Token) üretir.
2.  **Token Validasyonu:** Gelen her istekte, sunucu bu token'ın imzasını ve geçerlilik süresini kontrol eder. Veritabanına gitmeye gerek kalmadan doğrulama yapılır (Stateless).

### 5.2. Frontend Entegrasyonu (React + Context API)
Frontend tarafında güvenlik yönetimi merkezi bir hale getirilmiştir.

-   **AuthContext:** Uygulamanın herhangi bir yerinden (Navbar, Dashboard vb.) kullanıcının giriş yapıp yapmadığını sorgulamayı sağlayan global durum yöneticisi.
-   **Role-Based Access Control (RBAC):** `ProtectedRoute` bileşeni ile sadece belirli role sahip (örn: Advisor) kullanıcıların belirli sayfalara erişmesi sağlanabilir.
-   **Axios Interceptors:**
    ```typescript
    // Otomatik Token Ekleme Mekanizması
    api.interceptors.request.use((config) => {
        const token = localStorage.getItem('token');
        if (token) config.headers.Authorization = `Bearer ${token}`;
        return config;
    });
    ```
    Bu yapı sayesinde her API isteğinde manuel olarak header eklemeye gerek kalmaz, kod tekrarı önlenir.

---

## 6. Sonuç ve Gelecek Planlaması

Şu ana kadar projenin **iskelet yapısı** ve **güvenlik duvarı** başarıyla inşa edilmiştir. Sistem, gerçek kullanıcıları kaydedip giriş yaptırabilecek ve yetkilendirebilecek durumdadır.

### Sırada Ne Var? (Faz 3)
Bir sonraki aşamada, projenin ana fonksiyonu olan **"Proje Yönetimi"** modülü geliştirilecektir:
1.  **Proje Varlığı (Entity):** Başlık, Açıklama, Teknoloji, Durum alanlarını içeren yapı.
2.  **Başvuru Sistemi:** Öğrencilerin proje önermesi ve danışmanların bu önerileri bir panel üzerinden onaylaması/reddetmesi.
3.  **Dashboard:** Kullanıcı rolüne göre özelleştirilmiş (Öğrenci için "Projem", Danışman için "Bekleyen Başvurular") ana ekran tasarımı.
