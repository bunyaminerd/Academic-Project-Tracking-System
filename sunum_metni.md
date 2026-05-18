# APTYS — Danışman Sunum Metni

> **Not:** Bu metin, hocaya sunumu yaparken söyleyeceğin cümlelerdir. Teknik terimler parantez içinde sade dille açıklanmıştır. Parantez içindeki açıklamaları okuman gerekmez — hoca sorarsa kullanabilirsin.

---

## Giriş

Hocam merhabalar. Bugün APTYS projemizin şu ana kadar geldiği noktayı size göstermek istiyorum. APTYS, yani "Akademik Proje Takip ve Yönetim Sistemi", üniversitemizdeki bitirme projelerinin dijital ortamda yönetilmesini sağlayan bir web uygulaması. Öğrenciler projelerini buradan önerebilecek, danışmanlar bu önerileri inceleyip onaylayabilecek ve tüm süreç tek bir yerden takip edilebilecek.

---

## Gantt Çizelgesi Üzerinde Neredeyim?

Gantt çizelgemize baktığımızda, projeyi beş ana aşamaya ayırmıştık. Bunlardan ilk ikisi — yani **Planlama ve Analiz** ile **Altyapı ve Ortam Kurulumu** aşamaları — tamamen tamamlandı. Şu anda üçüncü aşama olan **Modüler Geliştirme** kısmının ilk parçası, yani **Kullanıcı Yönetimi** üzerindeyim. Bu modül de bitiş aşamasında. Yani planladığımız takvimle birebir aynı noktadayız, herhangi bir gecikme yok.

---

## Şimdiye Kadar Ne Yaptım?

### 1. Önce Sistemi Planladım

En başta oturup sistemi kimlerin kullanacağını, ne tür işlemler yapacaklarını ve hangi sayfalara ihtiyaç olduğunu belirledim.

---

#### Kimler Kullanacak?

Sistemde üç tür kullanıcı var:

| Rol | Kim? | Ne Yapacak? |
|---|---|---|
| **Öğrenci** | Bitirme projesi yapacak öğrenciler | Proje önerisi göndermek, ilerleme bildirmek, danışmanın yorumlarını okumak |
| **Danışman** | Proje danışmanlığı yapan akademisyenler | Gelen önerileri değerlendirmek, öğrenci çalışmalarını takip etmek |
| **Yönetici** | Bölüm koordinatörü gibi bir sistem yöneticisi | Kullanıcı rollerini yönetmek, danışman ataması yapmak |

---

#### Her Rol Ne Yapabilecek?

**Öğrenci:**
- Sisteme kayıt olabilir (otomatik "Öğrenci" rolü atanır)
- Giriş yapıp kendi panelini görebilir
- Proje önerisi oluşturup danışmana gönderebilir
- Projesinin durumunu takip edebilir (bekliyor / onaylandı / reddedildi)
- İlerleme raporu ve dosya yükleyebilir
- Danışmanın geri bildirimlerini okuyabilir

**Danışman:**
- Kendisine gelen proje önerilerini listeleyip değerlendirebilir
- Öğrencilerin yüklediği raporları inceleyebilir
- Öğrencilere yazılı geri bildirim verebilir

**Yönetici:**
- Tüm kullanıcıları görebilir ve rollerini değiştirebilir
- Sistemdeki tüm projelere bakabilir

---

#### Temel Kullanıcı Senaryoları

**Senaryo 1 — Öğrenci proje önerisi gönderir:**
> Ahmet sisteme giriş yapar → "Yeni Proje Öner" butonuna tıklar → Başlık, açıklama ve teknoloji bilgilerini girer → Gönder butonuna basar → Durumu "Bekliyor" olarak görünür.

**Senaryo 2 — Danışman öneriyi değerlendirir:**
> giriş yapar → "Bekleyen Başvurular"da Ahmet'in önerisini görür → Detayları inceler → "Onayla" butonuna basar → Ahmet'in durumu "Onaylandı" olur.

**Senaryo 3 — Yeni kullanıcı kayıt olur:**
> Öğrenci kayıt sayfasına gider → Bilgilerini girer → "Öğrenci" rolüyle kaydedilir → Giriş sayfasına yönlendirilir.

---

### 2. Sistemin Yapısını Oluşturdum (Mimari)

Projeyi üç ayrı klasöre/katmana böldüm. Bunu şöyle düşünebilirsiniz: bir şirket düşünün — biri kuralları koyan departman, biri fiilen işi yapan departman, biri de müşterilerle konuşan departman. Birinde değişiklik yapınca diğerleri bozulmasın diye böyle ayırdım.

**1. Kurallar Katmanı (APTYS.Core):**
Bu katman "sistemde ne var, ne olabilir" sorusunu cevaplayıyor. Mesela "bir kullanıcının adı ve emaili olur" veya "kayıt için ad, email ve şifre gerekir" gibi kurallar burada tanımlı. Ama nasıl kaydedileceğini, şifrenin nasıl kontrol edileceğini bu katman bilmez — sadece kuralları belirler.

**2. İş Yapan Katman (APTYS.Infrastructure):**
Bu katman kuralları gerçekleştiriyor. Veritabanıyla konuşan, şifreyi kontrol eden, giriş yaptığında dijital kimlik kartı üreten kodlar burada. Veritabanı tabloları da burada tanımlı — Kullanicilar, Roller, KullaniciRolleri gibi tablolar var ve hepsi Türkçe isimlendirilmiş.

Ayrıca uygulama her açıldığında otomatik olarak üç rol oluşturuyor: Öğrenci, Danışman ve Yönetici. Bunu "başlangıç verisi ekleme" diyebiliriz — sistem ilk çalıştığında bu rollerin var olması garanti ediliyor.

**3. Dış Dünyaya Açılan Katman (APTYS.API):**
Bu katman, kullanıcıdan gelen istekleri karşılıyor. Mesela birisi "kayıt olmak istiyorum" dediğinde bu katman o isteği alıp, iş yapan katmana iletiyor. Şu anda iki kapısı var: biri kayıt olmak, diğeri giriş yapmak için. Ayrıca tüm ayarlar burada — veritabanı adresi, güvenlik anahtarı, hangi adreslerden gelen isteklere izin verildiği gibi.

Bu ayrımın avantajı: ileride bir parçayı değiştirmem gerekirse diğer parçalar bundan etkilenmiyor. Mesela veritabanını değiştirmek istesem, sadece iş yapan katmana dokunmam yeterli.

---

### 3. Veritabanını Kurdum

Veritabanı olarak PostgreSQL kullanıyorum. Tabloları elle SQL yazarak değil, "Code-First" dediğimiz bir yöntemle oluşturdum. Yani ben kod tarafında sınıfları tanımlıyorum, sistem bu sınıflara bakarak veritabanı tablolarını otomatik oluşturuyor. Böylece veritabanındaki her değişikliğin geçmişi kod tarafında versiyonlanmış oluyor — kim ne zaman ne değiştirmiş, hep kayıt altında.

Şu anda veritabanında aktif kullanılan tablolar: **Kullanicilar** (kayıtlı kullanıcılar), **Roller** (Öğrenci, Danışman, Yönetici) ve **KullaniciRolleri** (hangi kullanıcının hangi rolde olduğu). Bunların yanında kullandığım kimlik doğrulama kütüphanesinin otomatik oluşturduğu birkaç tablo daha var, bunlar şimdilik boş ama sistemin altyapısı için varlıkları gerekiyor.

---

### 4. Güvenlik Altyapısını Kurdum

Sisteme "kim giriş yapıyor, yetkisi ne" sorusunu çözen bir güvenlik yapısı ekledim. Çalışma mantığı şöyle:

1. Kullanıcı email ve şifresiyle giriş yapıyor
2. Sunucu şifreyi kontrol ediyor — doğruysa kullanıcıya bir **dijital kimlik kartı** veriyor *(teknik adıyla JWT token)*
3. Bu kimlik kartının içinde kullanıcının adı, emaili ve rolü yazıyor
4. Kullanıcı bundan sonra her işlemde bu kartı gösteriyor
5. Sunucu karta bakarak "bu kişi kim, ne yapmaya yetkili" sorusuna veritabanına tekrar sormadan cevap verebiliyor
6. Kartın bir süresi var (60 dakika), süresi dolunca kullanıcı tekrar giriş yapması gerekiyor

Bu hem hızlı hem de güvenli bir yöntem. Şifreler veritabanında düz metin olarak değil, **tek yönlü şifrelenmiş** *(hashlenmiş)* olarak tutuluyor. Yani veritabanına biri sızsa bile şifreleri okuyamaz.

---

### 5. Kullanıcı Kayıt ve Giriş Sistemini Yaptım

İki temel işlem var: **kayıt olma** ve **giriş yapma**.

Bir kullanıcı kayıt olduğunda sisteme otomatik olarak "Öğrenci" rolü atanıyor. Danışman yetkisi ise yönetici tarafından manuel olarak veriliyor — bu bilinçli bir tercih çünkü herkesin kendini danışman olarak kaydetmesini istemiyoruz.

Giriş yapıldığında sunucu, kullanıcının bilgilerini içeren dijital kimlik kartını üretiyor. Ön yüz *(arayüz tarafı)* bu kartı tarayıcının hafızasına kaydediyor ve her sayfaya giderken bu kartı otomatik olarak sunucuya gönderiyor.

---

### 6. Arayüzü Oluşturdum

Ön yüz tarafında React kullandım. React, Facebook'un geliştirdiği bir arayüz teknolojisi — sayfayı parçalara bölüp her parçayı bağımsız olarak yönetmeyi sağlıyor.

Şu anda üç temel sayfa var:

| Sayfa | Ne İşe Yarıyor? |
|---|---|
| **Giriş Sayfası** | Email ve şifre ile sisteme giriş |
| **Kayıt Sayfası** | Ad soyad, email ve şifre ile yeni hesap oluşturma |
| **Ana Panel (Dashboard)** | Giriş yaptıktan sonra açılan karşılama ekranı — kullanıcının bilgileri ve proje modülü için hazırlanan alan |

Arayüzde birkaç güvenlik önlemi de var:
- **Giriş yapmamış biri** ana panele erişmeye çalışırsa, otomatik olarak giriş sayfasına yönlendiriliyor
- Giriş sırasında bir hata olursa (yanlış şifre, kayıtsız email) Türkçe hata mesajı gösteriliyor
- Kayıt sırasında aynı emaille tekrar kayıt denenirse uyarı veriyor

Arayüz henüz çok zengin değil çünkü bu aşamada odağım altyapının sağlam kurulmasıydı. Proje başvuru modülü geldiğinde panel çok daha dolu ve işlevsel olacak.

---

## Canlı Gösterim

Hocam, dilerseniz şimdi sistemi canlı olarak göstereyim.

*(Tarayıcıyı aç, localhost:5173 adresine git)*

Gördüğünüz gibi karşımızda giriş sayfası var. APTYS markası, üniversite adımız burada yazıyor. Ben daha önce bir test hesabı oluşturdum, onunla giriş yapıyorum...

*(Email ve şifreyi gir, giriş yap)*

Gördüğünüz gibi ana panele yönlendirildim. Burada hesap bilgilerim görünüyor — adım, emailim ve rolüm "Öğrenci" olarak yazıyor. Çünkü yeni kayıt olan herkes otomatik olarak öğrenci rolünde başlıyor.

Sağ üstte çıkış butonu var. Ona basarsam tekrar giriş sayfasına dönüyorum. Ve giriş yapmadan direkt ana panele gitmeye çalışırsam — bakın, koruma çalışıyor, beni giriş sayfasına yönlendiriyor.

---

## Bundan Sonraki Adımlar

Gantt çizelgesine göre önümüzde beş modül, bir test aşaması ve canlıya aktarım var:

---

### Modül 1 — Proje Başvuru Modülü (1 – 20 Mart)

Bu modül projenin kalbi diyebiliriz. Şu anda sistemde kullanıcılar var ama henüz "proje" kavramı yok. Bu modülde:

- Veritabanına **Proje** tablosu ekleyeceğim — her projenin başlığı, açıklaması, teknolojileri ve durumu olacak
- Öğrenci tarafında **"Yeni Proje Öner"** formu olacak
- Danışman tarafında **"Bekleyen Başvurular"** paneli olacak — onayla/reddet butonlarıyla
- Ana panel role göre özelleşecek: öğrenci kendi projesini, danışman bekleyen başvuruları görecek

Bu modülden sonra sistem gerçek anlamda bir iş yapan hale gelecek.

---

### Modül 2 — İlerleme ve Rapor Modülü (21 Mart – 5 Nisan)

- Öğrenci proje sayfasından **ilerleme raporu** yazabilecek
- Danışman raporları kronolojik olarak görebilecek
- Projenin ilerleyişi bir **zaman çizelgesi** şeklinde görselleştirilecek

---

### Modül 3 — Dosya Yönetimi Modülü (1 – 15 Nisan)

- Öğrenci **dosya yükleyebilecek** (PDF, sunum, ZIP vb.)
- Danışman bu dosyaları **görüntüleyip indirebilecek**

---

### Modül 4 — Geri Bildirim Modülü (10 – 25 Nisan)

- Danışman, projeye **yazılı geri bildirim** bırakabilecek
- Öğrenci bu geri bildirimleri kendi sayfasında görecek
- Geri bildirimler bir konuşma akışı gibi tarih sırasıyla listelenecek

---

### Modül 5 — Bildirim ve E-posta Modülü (20 – 30 Nisan)

- Proje onaylanınca/reddedilince öğrenciye **otomatik e-posta** gidecek
- Danışmana yeni başvuru geldiğinde bildirim gönderilecek
- Sistem içinde bir **bildirim paneli** olacak

---

### Test ve Entegrasyon (1 – 10 Mayıs)

- Tüm akışları uçtan uca test edeceğim (kayıt ol → giriş yap → proje öner → onayla → rapor gönder → geri bildirim ver)
- Güvenlik testleri: yetkisiz erişim, başkasının projesini görme, süresi dolmuş kimlik kartı gibi durumları kontrol edeceğim

---

### Canlıya Aktarım (11 – 20 Mayıs)

- Sistemi bir sunucuya yükleyeceğim
- Bir web adresi üzerinden erişilebilir hale getireceğim

---

### Genel Takvim Özeti

| Dönem | Ne Yapılacak |
|---|---|
| **Mart 2026** | Proje başvuru modülü + rapor modülü |
| **Nisan 2026** | Dosya yönetimi + geri bildirim + bildirim sistemi |
| **Mayıs 1-10** | Test ve entegrasyon |
| **Mayıs 11-20** | Canlıya aktarım |

Projenin 20 Mayıs'a kadar tamamlanması hedefleniyor. Mayıs sonuna kadar yaklaşık 10 günlük tampon süremiz de var.

---

## Kapanış

Özetle hocam, şu ana kadar sistemin temelini attım. Veritabanı çalışıyor, güvenlik altyapısı hazır, kullanıcılar kayıt olup giriş yapabiliyor ve herkesin rolü doğru şekilde atanıyor. Arayüzde giriş, kayıt ve ana panel sayfaları çalışıyor, giriş yapmamış kişiler korunan sayfalara erişemiyor. Bundan sonra asıl işlevsellik olan proje başvuru modülüne geçiyorum. Takvimle birebir aynı hızdayız. Sorularınız varsa memnuniyetle cevaplarım.

---

## 🆘 Hoca Sorarsa — Hızlı Cevap Rehberi

> Bu bölümü sunumda okumazsın. Hoca soru sorarsa bakabileceğin kısa notlar.

| Hoca Sorusu | Cevabın |
|---|---|
| "Clean Architecture ne?" | "Projeyi 3 bağımsız klasöre böldüm. Birinde kurallar, birinde işin yapılışı, birinde de dış dünyayla iletişim var. Birinde değişiklik yapınca diğerleri bozulmuyor." |
| "JWT ne?" | "Kullanıcı giriş yapınca sunucunun verdiği dijital kimlik kartı. İçinde ad, email ve rol yazıyor. Her istekte bu kartı gösteriyor, sunucu her seferinde veritabanına sormak zorunda kalmıyor." |
| "Code-First ne?" | "Tabloları SQL yazarak değil, kod tarafında sınıf tanımlayarak oluşturuyorum. Sistem sınıflara bakarak tabloları kendisi yaratıyor." |
| "Entity Framework ne?" | "Veritabanıyla SQL yazmadan konuşmamı sağlayan araç. Ben C# kodu yazıyorum, o arka planda SQL'e çeviriyor." |
| "Identity ne?" | "Microsoft'un hazır kullanıcı yönetim kütüphanesi. Şifre güvenliği, kullanıcı oluşturma, rol atama gibi işleri sıfırdan yazmak yerine bu kütüphane hallediyor." |
| "CORS ne?" | "Arayüz ve sunucu farklı adreslerde çalışıyor. CORS, sunucuya 'bu adresten gelen isteklere izin ver' dememizi sağlıyor." |
| "Neden PostgreSQL?" | "Açık kaynak, ücretsiz, güvenilir ve kurumsal projelerde yaygın. .NET ile iyi çalışıyor." |
| "Neden React?" | "Modern, topluluk desteği çok büyük, bileşen bazlı çalışması kodu düzenli tutuyor." |
| "Neden .NET?" | "Microsoft destekli, kurumsal projelerde standart, güvenlik kütüphaneleri hazır geliyor." |
| "Şifreler güvende mi?" | "Evet, şifreler düz metin olarak saklanmıyor. Tek yönlü şifrelenmiş halde tutuluyor, yani veritabanına sızılsa bile okunması mümkün değil." |
