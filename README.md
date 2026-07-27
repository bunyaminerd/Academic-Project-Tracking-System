# Akademik Proje Takip Sistemi (APTYS)

Akademik Proje Takip Sistemi (APTYS), üniversitelerdeki bitirme projesi ve tez süreçlerini uçtan uca dijital ortamda yönetmek amacıyla geliştirilmiş tam yığın (full-stack) bir web uygulamasıdır. Sistem; yönetici (Admin), danışman (Advisor) ve öğrenci (Student) olmak üzere üç farklı rolü destekler ve her role özel izole edilmiş bir panel sunar.

Öğrenciler sistem üzerinden danışman tercihinde bulunabilir, proje başvurusu oluşturabilir ve başvurusunun onay durumunu takip edebilir. Danışmanı tarafından kabul edilen öğrenci; haftalık ilerleme raporu yazabilir, proje dosyası yükleyebilir, görevlerini Gantt şemasıyla planlayabilir, proje sürecine ait notlar tutabilir ve danışmanıyla doğrudan mesajlaşabilir. Danışmanlar ise kendilerine atanan öğrencilerin tüm bu faaliyetlerini tek bir panel üzerinden takip edebilir; raporlara geri bildirim ekleyebilir, dosyaları indirebilir ve öğrencilerle iletişime geçebilir. Yönetici rolü kullanıcı hesaplarını, sistem geneli duyuruları ve tercih sürecinin açılıp kapanması gibi sistem ayarlarını yönetir.

## Proje Yapısı

Uygulama, çok katmanlı mimari (N-Tier Architecture) ile aşağıdaki projelerden oluşmaktadır:

```
BitirmeProjesi/
├── APTYS.API/             # REST API, Controller'lar, uygulama giriş noktası
├── APTYS.Core/            # Domain modelleri, interface'ler, DTO'lar, enum'lar
├── APTYS.Infrastructure/  # EF Core DbContext, repository implementasyonları, migration'lar
└── client/                # React + TypeScript tabanlı SPA arayüzü
```

## Kullanılan Teknolojiler

### Backend
- .NET 10 Web API
- Entity Framework Core (Code-First)
- ASP.NET Core Identity & JWT Bearer Authentication
- ClosedXML (Excel dışa aktarma)
- OpenAPI / Swagger

### Frontend
- React 19 & TypeScript
- Vite
- React Router DOM v7
- Axios
- Recharts (grafik ve görselleştirme)
- React Context API (kimlik doğrulama durumu yönetimi)

---

## Uygulama İşlevleri

### Kimlik Doğrulama ve Yetkilendirme

- Kullanıcılar e-posta ve şifre ile sisteme giriş yapar.
- JWT tabanlı token mekanizması kullanılır; `jwt-decode` ile client tarafında token ayrıştırılır.
- Her endpoint, kullanıcının rolüne göre `[Authorize(Roles = "...")]` ile korunmaktadır.
- Üç rol mevcuttur: `Admin`, `Advisor` (Danışman), `Student` (Öğrenci).

---

### Yönetici (Admin) Paneli

**Kullanıcı Yönetimi**
- Sisteme danışman ve öğrenci hesabı ekleme, düzenleme ve silme.
- Kullanıcı listesini görüntüleme; rol bazlı filtreleme.
- Kullanıcı verilerini Excel formatında dışa aktarma (ClosedXML).

**Duyuru Yönetimi**
- Tüm kullanıcılara görünecek sistem duyuruları oluşturma, düzenleme ve silme.

**Sistem Ayarları**
- Tercih sürecinin açılıp kapatılması (`TercihSureciAktifMi` anahtarı).
- Danışmanların yeni proje konusu ekleyebilmesi bu ayara bağlıdır; süreç kapalıyken konu eklenemez.

---

### Danışman (Advisor) Paneli

**Proje Konusu Yönetimi**
- Kendi proje konusu havuzunu oluşturma (başlık ve açıklama).
- Mevcut konuları listeleme ve silme.
- Konu ekleme yalnızca sistem ayarında tercih süreci açıkken mümkündür.

**Başvuru Yönetimi**
- Öğrencilerden gelen proje başvurularını listeleme.
- Başvuruları onaylama veya reddetme.
- Onaylanan öğrencilerin listesine erişim.

**Öğrenci Takibi**
- Onaylanan her öğrenci için ayrı bir takip sayfası.
- Öğrencinin yüklediği dosyaları görüntüleme ve indirme.
- Öğrencinin oluşturduğu haftalık raporları görüntüleme.
- Raporlara geri bildirim (yorum) ekleme veya güncelleme.
- Öğrencinin Gantt şemasındaki görev planını görüntüleme.
- Öğrencinin proje not defterini görüntüleme ve not ekleme.

**Mesajlaşma**
- Onaylanan öğrencilerle birebir mesajlaşma.
- Gelen kutusu, gönderilen kutusu ve geri dönüşüm kutusu.
- Mesajları okundu olarak işaretleme, silme ve geri yükleme.
- Okunmamış mesaj sayısı bildirimi.

---

### Öğrenci (Student) Paneli

**Danışman Tercihi ve Başvuru**
- Sistemdeki aktif danışmanları ve her danışmanın proje konusu havuzunu görüntüleme.
- Tercih listesi oluşturarak birden fazla danışmana sıralı başvuru yapma.
- Mevcut başvurularını ve her birinin durumunu (Beklemede / Onaylandı / Reddedildi) takip etme.

**Haftalık Rapor Yönetimi**
- Haftalık ilerleme raporu oluşturma (başlık, içerik, hafta no).
- Mevcut raporları düzenleme ve silme.
- Danışmandan gelen geri bildirimleri rapor detayında görüntüleme.

**Dosya Yönetimi**
- Proje dosyası yükleme (25 MB sınırı, opsiyonel hafta no etiketiyle).
- Yüklenen dosyaları listeleme ve silme.
- Dosyaları indirme (danışman da erişebilir).

**Gantt Şeması ile Görev Planı**
- Proje görevleri oluşturma (başlık, başlangıç tarihi, bitiş tarihi, durum).
- Görevleri düzenleme ve silme.
- Görev planını Gantt şeması üzerinde görsel olarak takip etme.

**Proje Not Defteri**
- Proje sürecine ait kişisel notlar ekleme ve silme.
- Danışmanın eklediği notları aynı arayüzde görüntüleme.

**Mesajlaşma**
- Danışmanı ile birebir mesajlaşma.
- Gelen kutusu, gönderilen kutusu ve geri dönüşüm kutusu.
- Mesajları okundu olarak işaretleme, silme ve geri yükleme.
- Okunmamış mesaj sayısı bildirimi.

---

