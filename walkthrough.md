# APTYS — Proje İnceleme Raporu

**APTYS** (Akademik Proje Takip ve Yönetim Sistemi), **Kütahya Sağlık Bilimleri Üniversitesi** için geliştirilmekte olan bir bitirme projesidir. Üniversitedeki bitirme projeleri ve tez süreçlerinin dijital ortamda yönetilmesini hedefler.

---

## Teknoloji Yığını

| Katman | Teknoloji |
|---|---|
| **Backend** | .NET 8/10, ASP.NET Core Web API |
| **Veritabanı** | PostgreSQL + Entity Framework Core (Code-First) |
| **Kimlik Doğrulama** | ASP.NET Identity + JWT (JSON Web Token) |
| **Frontend** | React 19 + TypeScript + Vite 7 |
| **HTTP İstemci** | Axios (interceptor ile otomatik token ekleme) |
| **Routing** | React Router DOM v7 |

---

## Mimari Yapı (Clean Architecture)

Proje, 4 katmanlı **temiz mimari** (Clean Architecture) ile tasarlanmış:

```mermaid
graph TD
  subgraph Backend[".NET Backend"]
    API["🌐 APTYS.API<br/>(Controllers, Program.cs)"]
    INFRA["⚙️ APTYS.Infrastructure<br/>(AuthService, DbContext, Migrations)"]
    CORE["💎 APTYS.Core<br/>(Entities, DTOs, Interfaces)"]
  end

  CLIENT["🖥️ client/<br/>(React + Vite + TypeScript)"]

  CLIENT -- "HTTP (Axios)" --> API
  API --> CORE
  API --> INFRA
  INFRA --> CORE
```

---

## Katman Detayları

### 1. `APTYS.Core` — Çekirdek Katman (Sıfır Bağımlılık)

İş kurallarını ve sözleşmeleri tanımlar. Hiçbir dış kütüphaneye (EF Core, API vb.) bağımlı değildir.

| Dosya | Açıklama |
|---|---|
| [Kullanici.cs](file:///Users/bunyaminerdogan/Documents/calismaAlani/BitirmeProjesi/APTYS.Core/Entities/Kullanici.cs) | `IdentityUser`'dan türeyen kullanıcı entity'si. Ek olarak `AdSoyad` alanı içerir |
| [Rol.cs](file:///Users/bunyaminerdogan/Documents/calismaAlani/BitirmeProjesi/APTYS.Core/Entities/Rol.cs) | `IdentityRole`'den türeyen özel rol entity'si |
| [GirisBilgileri.cs](file:///Users/bunyaminerdogan/Documents/calismaAlani/BitirmeProjesi/APTYS.Core/DTOs/GirisBilgileri.cs) | Login DTO — `Email` + `Sifre` |
| [KayitBilgileri.cs](file:///Users/bunyaminerdogan/Documents/calismaAlani/BitirmeProjesi/APTYS.Core/DTOs/KayitBilgileri.cs) | Register DTO — `AdSoyad` + `Email` + `Sifre` |
| [IAuthService.cs](file:///Users/bunyaminerdogan/Documents/calismaAlani/BitirmeProjesi/APTYS.Core/Interfaces/IAuthService.cs) | Auth arayüzü: `RegisterAsync` ve `LoginAsync` metodları |

---

### 2. `APTYS.Infrastructure` — Altyapı Katmanı

Core'daki soyut tanımların (interfaces) somut implementasyonlarını içerir.

| Dosya | Açıklama |
|---|---|
| [ApplicationDbContext.cs](file:///Users/bunyaminerdogan/Documents/calismaAlani/BitirmeProjesi/APTYS.Infrastructure/Data/ApplicationDbContext.cs) | EF Core `IdentityDbContext`. Tablo isimleri Türkçe: `Kullanicilar`, `Roller`, `KullaniciRolleri` vb. |
| [DbInitializer.cs](file:///Users/bunyaminerdogan/Documents/calismaAlani/BitirmeProjesi/APTYS.Infrastructure/Data/DbInitializer.cs) | Seed data: **Student**, **Advisor**, **Admin** rollerini oluşturur. Opsiyonel ilk admin kullanıcı oluşturma desteği |
| [AuthService.cs](file:///Users/bunyaminerdogan/Documents/calismaAlani/BitirmeProjesi/APTYS.Infrastructure/Services/AuthService.cs) | JWT tabanlı kimlik doğrulama servisi. Register'da "Student" rolü otomatik atanır. Login'de JWT token üretilir (claims: ID, Email, FullName, Role) |

---

### 3. `APTYS.API` — Sunum Katmanı

RESTful Web API giriş noktası.

| Dosya | Açıklama |
|---|---|
| [Program.cs](file:///Users/bunyaminerdogan/Documents/calismaAlani/BitirmeProjesi/APTYS.API/Program.cs) | Bağımlılık enjeksiyonu (DI), CORS (`localhost:5173/5174`), JWT auth middleware, PostgreSQL bağlantısı, seed data çalıştırma |
| [AuthController.cs](file:///Users/bunyaminerdogan/Documents/calismaAlani/BitirmeProjesi/APTYS.API/Controllers/AuthController.cs) | `POST /api/auth/register` ve `POST /api/auth/login` endpoint'leri |

---

### 4. `client/` — Frontend (React + Vite + TypeScript)

| Dosya | Açıklama |
|---|---|
| [AuthContext.tsx](file:///Users/bunyaminerdogan/Documents/calismaAlani/BitirmeProjesi/client/src/context/AuthContext.tsx) | Global auth state (Context API). JWT decode ile kullanıcı bilgilerini çıkarır, token expire kontrolü yapar |
| [ProtectedRoute.tsx](file:///Users/bunyaminerdogan/Documents/calismaAlani/BitirmeProjesi/client/src/components/ProtectedRoute.tsx) | Auth guard — giriş yapmamış kullanıcıları `/login`'e yönlendirir |
| [AuthLayout.tsx](file:///Users/bunyaminerdogan/Documents/calismaAlani/BitirmeProjesi/client/src/components/AuthLayout.tsx) | Login/Register sayfaları için layout. Üst kısımda APTYS markası ve üniversite adı |
| [DashboardLayout.tsx](file:///Users/bunyaminerdogan/Documents/calismaAlani/BitirmeProjesi/client/src/components/DashboardLayout.tsx) | Dashboard layout — header'da kullanıcı adı ve çıkış butonu |
| [LoginPage.tsx](file:///Users/bunyaminerdogan/Documents/calismaAlani/BitirmeProjesi/client/src/pages/LoginPage.tsx) | Giriş formu — email/şifre, loading/error state'leri |
| [RegisterPage.tsx](file:///Users/bunyaminerdogan/Documents/calismaAlani/BitirmeProjesi/client/src/pages/RegisterPage.tsx) | Kayıt formu — ad soyad/email/şifre. Tüm yeni kayıtlar "Student" rolüyle oluşturulur |
| [api.ts](file:///Users/bunyaminerdogan/Documents/calismaAlani/BitirmeProjesi/client/src/services/api.ts) | Axios instance — `http://localhost:5016/api` base URL, interceptor ile otomatik Bearer token ekleme |
| [App.tsx](file:///Users/bunyaminerdogan/Documents/calismaAlani/BitirmeProjesi/client/src/App.tsx) | Ana routing — `/login`, `/register`, `/dashboard`. Basit bir dashboard sayfasında hesap bilgileri gösteriliyor |

---

## Mevcut Durum ve İlerleme

```mermaid
graph LR
  F1["✅ Faz 1<br/>Altyapı Kurulumu"] --> F2["✅ Faz 2<br/>Kimlik Doğrulama"] --> F3["⏳ Faz 3<br/>Proje Yönetimi"]

  style F1 fill:#22c55e,color:#fff
  style F2 fill:#22c55e,color:#fff
  style F3 fill:#f59e0b,color:#fff
```

| Faz | Durum | İçerik |
|---|---|---|
| **Faz 1 — Altyapı** | ✅ Tamamlandı | Clean Architecture, PostgreSQL, EF Core, DI, CORS |
| **Faz 2 — Kimlik Doğrulama** | ✅ Tamamlandı | JWT auth, register/login, role-based access, React Context, protected routes |
| **Faz 3 — Proje Yönetimi** | ⏳ Planlandı | Proje entity, başvuru sistemi, danışman onay paneli, role-based dashboard |

---

## Kullanıcı Rolleri

| Rol | Açıklama |
|---|---|
| **Student** | Öğrenci — kayıt olanlara otomatik atanır |
| **Advisor** | Danışman — admin tarafından yetkilendirilir |
| **Admin** | Sistem yöneticisi — seed ile oluşturulabilir |
