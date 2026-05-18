# APTYS Gelişim Özeti ve Uygulama Yöntemi

Bu doküman, APTYS projesinin başlangıcından bugüne kadar yapılan geliştirmeleri ve bu geliştirmelerin teknik olarak nasıl hayata geçirildiğini özetler.

## 1) Proje Kapsamı ve Hedef

APTYS (Akademik Proje Takip ve Yönetim Sistemi), öğrenci-danışman bitirme projesi sürecini tek platformda yönetmek için geliştirildi.

Ana hedefler:
- Başvuru, onay, haftalık rapor, görev planı, dosya yönetimi ve geri bildirim süreçlerini dijitalleştirmek
- Danışman-öğrenci iletişimini kayıt altına almak
- Süreci izlenebilir, ölçülebilir ve kurumsal bir arayüzle sunmak

## 2) Teknik Mimari ve Kullanılan Yaklaşım

Sistem Clean Architecture yaklaşımıyla katmanlı kuruldu:
- `APTYS.Core`: Entity, DTO, Interface, Enum
- `APTYS.Infrastructure`: EF Core, DbContext, servis implementasyonları, migration
- `APTYS.API`: Controller, JWT auth, DI, endpoint katmanı
- `client`: React + TypeScript + Vite kullanıcı arayüzü

Kritik teknik kararlar:
- Kimlik ve rol yönetimi: ASP.NET Identity + JWT
- Veritabanı: PostgreSQL
- ORM: Entity Framework Core (Code-First migration)
- Frontend veri erişimi: Axios tabanlı servis dosyaları
- Rol bazlı görünürlük ve menü: token claim + route koruması

## 3) Modül Bazlı Gelişim Süreci

## 3.1 Kullanıcı Yönetimi ve Kimlik Doğrulama

Yapılanlar:
- Kayıt/giriş akışı
- JWT ile oturum yönetimi
- Student/Advisor rolü bazlı yetkilendirme

Nasıl yapıldı:
- Backend’de Identity konfigürasyonu ve JWT middleware eklendi
- Frontend’de `AuthContext` ile kullanıcı durumu yönetildi
- API isteklerinde token gönderimi standartlaştırıldı

## 3.2 Proje Başvuru ve Onay

Yapılanlar:
- Öğrenci başvuru oluşturma
- Danışman başvuru listeleme ve karar verme (onay/red)
- Başvuru durum takibi

Nasıl yapıldı:
- `ProjeBasvurusu` odaklı servis/controller akışı tasarlandı
- DTO bazlı doğrulama ve durum güncelleme endpointleri yazıldı
- Frontend’de öğrenci ve danışman için ayrı sayfa/aksiyonlar oluşturuldu

## 3.3 Haftalık Rapor ve İlerleme

Yapılanlar:
- Öğrenci haftalık rapor ekleme/güncelleme/silme
- Danışman öğrenci raporlarını görüntüleme
- Öğrencinin rapor geçmişi zaman çizgisi görünümü
- Raporların "son eklenen üstte" sıralanması

Nasıl yapıldı:
- `HaftalikRapor` entity + rapor servisleri
- Öğrenci için CRUD endpointleri
- Frontend’de rapor formu + kart/zaman çizelgesi yapısı
- Liste sıralaması `olusturulmaTarihi` ve `id` bazlı güncellendi

## 3.4 Dosya ve Belge Yönetimi

Yapılanlar:
- Proje dosyası yükleme, listeleme, indirme/silme
- Öğrenci ve danışman tarafında dosya görüntüleme
- Dosyaların hafta bazlı gruplandırılması (`HaftaNo`)
- Upload işleminin `Proje Dosyalarım` ekranından alınarak `Haftalık Raporlarım` içindeki "Rapor Ekle" formuna taşınması

Nasıl yapıldı:
- `ProjeDosyasi` entity’sine `HaftaNo` alanı eklendi
- Core katmanda doğrudan `IFormFile` bağımlılığı kaldırıldı
- `DosyaYuklemeDto` ile stream tabanlı upload akışı tasarlandı
- Frontend’de `FormData` ile opsiyonel hafta numarası gönderildi

## 3.5 Danışman Geri Bildirim ve Değerlendirme

Yapılanlar:
- Danışmanın rapora geri bildirim vermesi
- Durum sınıflandırması: Yeterli / Eksik / RevizeEdilmeli
- Öğrenci tarafında geri bildirimin rapor altında görünmesi

Nasıl yapıldı:
- `DanismanGeriBildirimi` entity ve `GeriBildirimDurumu` enum eklendi
- Her rapora tek geri bildirim olacak şekilde `RaporId` unique index uygulandı
- Upsert (oluştur/güncelle) servis mantığı kuruldu

## 3.6 Bildirim ve Duyuru Yapısı

Yapılanlar:
- Sistem içi bildirim dropdown
- Danışmandan öğrencilere duyuru gönderimi
- Duyuruların dashboarddan ayrılıp menüde ayrı sayfaya taşınması

Nasıl yapıldı:
- `Bildirim` altyapısı ile okunmamış sayısı, okundu işaretleme uçları kullanıldı
- `DanismanDuyurusu` entity + servis + controller geliştirildi
- Frontend’de `Duyurular` menü sayfası ve form/liste bileşenleri eklendi

## 3.7 Gantt Entegrasyonu ve Gösterge İyileştirmeleri

Yapılanlar:
- Gantt görev planı modülü
- Dashboard zenginleştirmesi (öğrenci/danışman widgetları)
- Haftalık rapor grafiğinin "0/1 çubuk" yapısından çıkarılıp planlanan-gerçekleşen kıyasına dönüştürülmesi

Nasıl yapıldı:
- `ProjeGorev` endpointleriyle görevler hafta aralığında işlendi
- Rapor sayfasında Gantt verisi ile rapor haftaları birleştirildi
- Kümülatif yüzde eğrileri üretildi:
  - Planlanan: Gantt planına göre haftalık ilerleme
  - Gerçekleşen: Planlanan haftalar içinde raporlanan ilerleme

## 3.8 Danışman-Öğrenci Direkt Mesajlaşma (Yeni)

Yapılanlar:
- Öğrenci ve danışmanın doğrudan mesajlaşabilmesi
- Konuşma listesi, konuşma detayı, mesaj gönderme
- Konuşmayı okundu işaretleme ve bildirim üretimi
- Menüye `Mesajlar` sayfası eklendi

Nasıl yapıldı:
- Backend:
  - `DogrudanMesaj` entity eklendi
  - Mesaj DTO’ları (`MesajGonderDto`, `MesajYanitDto`, `MesajKisiDto`)
  - `IDogrudanMesajService` + `DogrudanMesajService`
  - `MesajController` endpointleri:
    - `GET /api/mesaj/kisiler`
    - `GET /api/mesaj/konusma/{digerKullaniciId}`
    - `POST /api/mesaj`
    - `PATCH /api/mesaj/konusma/{digerKullaniciId}/okundu`
  - Sadece onaylı danışman-öğrenci ilişkisi olan kullanıcılar arasında mesajlaşma yetkisi
  - Mesaj gönderiminde alıcıya sistem bildirimi düşürme
- Veritabanı:
  - `DogrudanMesajEklendi` migration oluşturulup DB’ye uygulandı
- Frontend:
  - `mesajApi.ts` servis katmanı eklendi
  - `MesajlarPage.tsx` ile iki kolonlu mesajlaşma ekranı hazırlandı
  - Sidebar ve route entegrasyonu yapıldı (`/dashboard/mesajlar`)

## 4) UI/UX ve Tasarım İyileştirmeleri

Yapılan başlıca düzenlemeler:
- Akademik/kurumsal tema için kart, tipografi, durum rozetleri standardize edildi
- Dashboard yerleşiminde boşluk ve hizalama sorunları giderildi
- Uzun metin taşma sorunları düzeltildi (`word-break`, `overflow-wrap`, `pre-wrap`)
- Rapor talep ekranı modal yerine sayfaya gömülü hale getirildi
- Duyurular dashboarddan bağımsız sayfaya taşınarak bilgi mimarisi sadeleştirildi

## 5) Geliştirme Sırasında Çözülen Teknik Sorunlar

Önemli örnekler:
- Core katmanda `IFormFile` bağımlılığı hatası:
  - Çözüm: Stream tabanlı DTO ile Core bağımsızlaştırıldı
- TypeScript build hataları (`enum`, `JSX`, `Link end`, tooltip formatter):
  - Çözüm: tipler ve component kullanımları proje ayarlarına uygun şekilde revize edildi
- Dashboard ve sayfa yerleşimindeki sağ boşluk:
  - Çözüm: grid kolon dağılımı ve container ortalama düzenlendi
- EF update sırasında geçici "build failed" durumları:
  - Çözüm: önce net build alınıp migration update yeniden çalıştırıldı

## 6) Mevcut Durum

Şu anda sistemde aktif olarak çalışan ana kabiliyetler:
- Kimlik doğrulama ve rol bazlı erişim
- Başvuru/Onay akışı
- Haftalık rapor yönetimi
- Gantt görev planı
- Dosya yönetimi (hafta ilişkili)
- Danışman geri bildirimi
- Bildirim ve duyuru sistemi
- Öğrenci-danışman direkt mesajlaşma

## 7) Projeyi Daha da Zenginleştirmek İçin Sonraki Adımlar

Önerilen ileri geliştirmeler:
- Mesajlaşma için gerçek zamanlı altyapı (SignalR)
- Mesaj ekleri (dosya) ve mesaj arama
- Görev/rapor bazlı konuşma thread’i
- Danışman iletişim SLA metrikleri (yanıt süresi, gecikme uyarıları)
- İleri dashboard analitikleri (haftalık trend, sapma analizi, kıyaslama)

---

Bu doküman, proje sunumu, ilerleme raporu ve teknik devir süreçlerinde referans olarak kullanılabilir.
