# ÖN SÖZ / TEŞEKKÜR

Bu bitirme projesinin yürütülmesi, araştırılması ve yazılımın baştan sona tasarlanıp kodlanması sürecinde desteklerini esirgemeyen, akademik bilgi birikimi ve tecrübeleriyle her zaman yol gösterici olan, karşılaştığım teknik ve kavramsal zorlukları aşmamda bana rehberlik eden değerli tez danışmanıma derin teşekkürlerimi sunarım. 

Eğitim hayatım boyunca hiçbir fedakarlıktan kaçınmayan, sadece bu projenin değil hayatımın her adımında maddi ve manevi destekleriyle daima yanımda olan, bana duydukları güvenle motivasyonumu her zaman en üst seviyede tutan kıymetli aileme teşekkürü bir borç bilirim. Ayrıca proje fikrinin olgunlaşması aşamasında değerli fikirlerini benimle paylaşan, yazılım test süreçlerinde kullanıcı deneyimi açısından geri bildirim veren tüm öğrenci arkadaşlarıma ve bölüm hocalarıma da şükranlarımı sunarım.

# ÖZET (Türkçe)

Bu araştırmanın temel amacı, yükseköğretim kurumlarında yürütülen bitirme projelerinin başvuru, onay, takip, dosya yönetimi ve geri bildirim süreçlerini tek bir çatı altında toplayarak standartlaştıran web tabanlı bir platform (Akademik Proje Takip ve Yönetim Sistemi - APTYS) geliştirmektir. Çalışmanın yöntemi kapsamında modern yazılım mühendisliği prensipleri ve Clean Architecture (Temiz Mimari) modeli kullanılarak; sistemin arka ucunda (backend) yüksek performans sağlayan ASP.NET Core (.NET 8), veri yönetiminde güçlü ilişkisel bütünlük sunan PostgreSQL ve ön ucunda (frontend) bileşen tabanlı, etkileşimli bir kullanıcı deneyimi sunan React (Vite) teknolojileriyle mimari yapı tasarlanmıştır. Araştırmanın çalışma grubunu proje yürüten lisans öğrencileri ve onlara akademik rehberlik yapan danışman öğretim üyeleri oluşturmaktadır. Sistem tasarımı öncesinde yapılan kapsamlı ihtiyaç analiziyle toplanan gereksinimler, öğrenci ve danışman rolleri üzerinden kullanım senaryoları çerçevesinde detaylıca analiz edilmiştir. 

Araştırma sonucunda elde edilen temel bulgulara göre, geliştirilen platform üzerinden öğrenci-danışman iletişiminin anlık mesajlaşma modülü ve sistem içi okunma bildirimleriyle büyük ölçüde güçlendirildiği tespit edilmiştir. Proje yönetim süreçleri kapsamında Gantt grafiği üzerinden haftalık hedeflerin planlanan ile gerçekleşen kıyasıyla takip edilebildiği, ayrıca akademik projeye ait kaynak kod ve metin dosyalarının hafta bazlı olarak güvenli, sürüm karmaşasından uzak bir biçimde depolanabildiği görülmüştür. Sonuç olarak, geleneksel yöntemlerle ve birbirinden bağımsız kanallarla (e-posta, sosyal mesajlaşma ağları vb.) yürütülen dağınık süreç; APTYS sayesinde merkezi, şeffaf, kayıt altına alınan ve metriklerle ölçülebilir kurumsal bir yapıya kavuşmuştur. Sonraki çalışmalar için sisteme gerçek zamanlı mesajlaşma altyapısının (SignalR) tam entegrasyonu, öğrenci performansını inceleyen ileri analitik göstergeler (sapma analizi) ve iletişim SLA metriklerinin eklenmesi önerilmektedir.

Anahtar kelimeler: Akademik Proje, Proje Yönetimi, Web Uygulaması, Clean Architecture, React, ASP.NET Core, Gantt Şeması.

# ÖZET (Abstract)

The main objective of this research is to develop a web-based platform (Academic Project Tracking and Management System - APTYS) that centralizes and standardizes the application, approval, tracking, file management, and feedback processes of graduation projects carried out in higher education institutions. Within the scope of the study's methodology, modern software engineering principles and the Clean Architecture model were utilized. The system architecture was designed using ASP.NET Core (.NET 8) in the backend for high performance, PostgreSQL for robust relational data management, and React (Vite) in the frontend for a component-based, interactive user experience. The study group consists of undergraduate students conducting their graduation projects and the academic advisors guiding them. The requirements gathered through a comprehensive needs analysis prior to the system design were meticulously analyzed within the framework of use cases based on student and advisor roles.

According to the main findings obtained as a result of the research, it was determined that student-advisor communication was significantly strengthened through the instant messaging module and in-system read receipts provided by the developed platform. Within the scope of project management processes, it was observed that weekly goals could be tracked by comparing planned versus actual progress via a Gantt chart, and that academic project source codes and text files could be stored securely on a weekly basis, avoiding version confusion. Consequently, the decentralized process traditionally managed through independent channels (e-mails, social messaging networks, etc.) has been transformed into a centralized, transparent, recorded, and metric-measurable institutional structure thanks to APTYS. For future studies, the full integration of a real-time messaging infrastructure (SignalR) into the system, advanced analytical indicators (deviation analysis) examining student performance, and the addition of communication SLA metrics are recommended.

Keywords: Academic Project, Project Management, Web Application, Clean Architecture, React, ASP.NET Core, Gantt Chart.

# İÇİNDEKİLER

Bu bölüm, Word belgesi üzerinden Microsoft Word'ün "İçindekiler Tablosu Oluştur" özelliği kullanılarak otomatik olarak oluşturulacaktır.

# KISALTMALAR VE SEMBOLLER LİSTESİ

- API: Application Programming Interface (Uygulama Programlama Arayüzü)
- APTYS: Akademik Proje Takip ve Yönetim Sistemi
- CORS: Cross-Origin Resource Sharing (Çapraz Kaynak Paylaşımı)
- DDD: Domain-Driven Design (Alan Odaklı Tasarım)
- DI: Dependency Injection (Bağımlılık Enjeksiyonu)
- DTO: Data Transfer Object (Veri Taşıma Nesnesi)
- EF Core: Entity Framework Core
- GUI: Graphical User Interface (Grafiksel Kullanıcı Arayüzü)
- HTTP: HyperText Transfer Protocol (Hiper Metin Transfer Protokolü)
- JSON: JavaScript Object Notation
- JWT: JSON Web Token
- ORM: Object-Relational Mapping (Nesne-İlişkisel Eşleme)
- RBAC: Role-Based Access Control (Rol Tabanlı Erişim Kontrolü)
- SLA: Service Level Agreement (Hizmet Seviyesi Sözleşmesi)
- UX/UI: User Experience / User Interface (Kullanıcı Deneyimi / Kullanıcı Arayüzü)

# TABLOLAR LİSTESİ

- Tablo 1: Kullanılan Yazılım Teknolojileri ve Kullanım Amaçları
- Tablo 2: APTYS Veritabanı Temel Tablo Yapısı ve İçerik Açıklamaları
- Tablo 3: Kullanıcı Rolleri ve Sistem İçindeki Erişim Yetkileri
- Tablo 4: Proje Geliştirme Süreci Zaman Planlaması (WBS)

# ŞEKİLLER LİSTESİ

- Şekil 1: Geleneksel Proje Yönetimi ile APTYS'nin Karşılaştırmalı İş Akışı
- Şekil 2: Clean Architecture (Temiz Mimari) Katmanları ve Bağımlılık Yönleri
- Şekil 3: JSON Web Token (JWT) Doğrulama Süreci Şeması
- Şekil 4: Frontend ve Backend Arasındaki API İstek-Cevap Döngüsü

# GRAFİKLER LİSTESİ

- Grafik 1: Planlanan ve Gerçekleşen İlerleme Kıyaslama Eğrileri (Gantt)
- Grafik 2: Öğrencilerin Haftalık Rapor Teslim Performans Dağılımı

# RESİMLER LİSTESİ

- Resim 1: Öğrenci ve Danışman Giriş/Kayıt Ekranı
- Resim 2: Sistem Ana Kontrol Paneli (Dashboard) Arayüzü
- Resim 3: Haftalık İlerleme Raporu Ekleme ve Düzenleme Ekranı
- Resim 4: Danışman Değerlendirme ve Geri Bildirim Paneli
- Resim 5: Proje Görevleri ve Gantt Şeması Görünümü
- Resim 6: Danışman ve Öğrenci Arası Doğrudan Mesajlaşma Ekranı

# BÖLÜM I: GİRİŞ

## 1.1. Problem Durumu
Üniversitelerde gerçekleştirilen bitirme projeleri, öğrencilerin lisans eğitimleri boyunca edindikleri teorik bilgileri pratiğe döktükleri, araştırma, geliştirme ve analitik düşünme yeteneklerini harmanladıkları en temel akademik süreçlerden birisidir. Bu süreç sadece bir ürün veya rapor ortaya koymaktan ibaret değildir; aynı zamanda proje başvurusundan danışman atamasına, haftalık düzenli raporlamalardan literatür taramasına, kaynak kodların tesliminden final tezinin sunumuna kadar oldukça karmaşık, disiplin gerektiren ve yakından takip edilmesi zorunlu olan çok aşamalı bir yaşam döngüsüdür. 

Geleneksel yöntemlerle ve birbirinden kopuk dijital kanallarla yürütülen proje yönetim süreçlerinde hem öğrenciler hem de akademik personel açısından çözülmesi gereken ciddi operasyonel sorunlar bulunmaktadır. Öğrenciler proje tekliflerini ve haftalık ilerleme raporlarını genellikle e-posta yoluyla iletmekte, geliştirdikleri kaynak kodları veya veri setlerini ise üçüncü parti bulut depolama servisleri aracılığıyla paylaşmaktadır. Bir danışman öğretim üyesinin aynı dönem içerisinde yirmiden fazla öğrencinin projesini eşzamanlı olarak yürüttüğü düşünüldüğünde; e-posta kutularında biriken yüzlerce dosya arasında kaybolma riski doğmakta, öğrencilerin gönderdiği raporların hangi haftaya veya hangi sürüme ait olduğunun takibi imkansız hale gelmektedir. 

Ayrıca iletişim süreçlerinin anlık mesajlaşma uygulamaları (WhatsApp, Telegram vb.) üzerinden gayriresmi kanallarla yürütülmesi, verilen akademik geri bildirimlerin kurumsal bir hafızada kayıt altına alınmasını engellemektedir. Değerlendirme aşamasında öğrencinin dönemsel performansının geriye dönük objektif metriklerle incelenebilmesi için gerekli olan şeffaf veriler (hangi hafta ne kadar çalıştı, geri bildirimleri zamanında uyguladı mı gibi) kaybolmaktadır. Yüz yüze yapılan toplantıların tutanak altına alınamaması, proje adımlarının Gantt şeması gibi profesyonel araçlarla izlenememesi sürecin verimliliğini düşürmekte ve öğrencinin proje yönetimi disiplini kazanmasına engel olmaktadır.

## 1.2. Araştırmanın Amacı
Bu araştırmanın temel amacı, akademik proje yönetim süreçlerinde karşılaşılan veri dağınıklığını, asimetrik iletişimi ve takip eksikliklerini bütünüyle gidermek maksadıyla “Akademik Proje Takip ve Yönetim Sistemi (APTYS)” isimli entegre ve kurumsal bir web platformunun tasarlanıp hayata geçirilmesidir. 

Sistem aracılığıyla gerçekleştirilmesi hedeflenen alt amaçlar şunlardır:
- Öğrencilerin proje başvurularının dijital ortamda alınarak onay/ret süreçlerinin hızlandırılması.
- E-posta bağımlılığını ortadan kaldırarak haftalık ilerleme raporlarının platform üzerinden formlar aracılığıyla toplanması ve zaman çizelgesi formatında sunulması.
- Öğrencinin planladığı görev takviminin bir Gantt grafiği üzerinden, haftalık gerçekleşen rapor verileriyle kıyaslanabilmesi (Planlanan vs. Gerçekleşen yüzdesi).
- Projeye ait tüm doküman, kaynak kod ve sunum dosyalarının "hafta bazlı" etiketlenerek bulut tabanlı merkezi bir arşivde tutulması.
- Öğrenci ve danışman arasındaki akademik iletişimin, sistem içi duyurular ve doğrudan mesajlaşma modülleri aracılığıyla kayıt altına alınarak resmi bir formata kavuşturulması.
- Gelişmiş yetkilendirme (JWT) mimarisiyle veri güvenliğinin ve kullanıcı mahremiyetinin en üst düzeyde sağlanması.

## 1.3. Araştırmanın Önemi
Bu araştırma, yükseköğretim kurumlarındaki gelenekselleşmiş proje yürütme usullerini uçtan uca dijital dönüşüme tabi tutması bakımından oldukça büyük bir öneme sahiptir. Öğrenciler açısından proje sürecini tamamen şeffaf, disiplinli ve kurumsal bir yapıya büründürerek onlara endüstri standartlarında (Jira, Trello gibi) bir proje yönetim aracı kullanma deneyimi kazandırır. Danışmanlar açısından ise, onlarca öğrencinin projesini dağınık e-posta kutuları yerine tek bir portal üzerinden, geriye dönük performans grafikleri eşliğinde izleme olanağı sunar. 

Bununla birlikte, oluşturulan dijital bellek sayesinde projeler sıradan birer ödev olmaktan çıkıp, geçmişten geleceğe referans olabilecek akademik veri setlerine dönüşmektedir. Sistem içi mesajlaşma, e-posta yerine sistem içi okunma bildirimleri (read receipts) sunan modüller sayesinde iletişimsizlikten kaynaklanan mağduriyetler giderilirken, notlandırma aşamasında öğretim üyesine öğrencinin dönem başından sonuna kadarki gelişimini somut verilerle sunan nesnel bir değerlendirme altyapısı teşkil eder. Akademik süreçlerde kağıt israfının önlenmesi ve sürdürülebilir yeşil kampüs hedeflerine katkı sunması da projenin sosyal faydaları arasındadır.

## 1.4. Araştırmanın Sınırlılıkları
Bu araştırmanın kapsamı, halihazırda üniversitelerde yürütülen lisans seviyesindeki bitirme projelerinin (yalnızca danışman ve öğrenci rolleri etrafında) yönetimini hedeflemektedir. Dolayısıyla jüri üyelerinin sürece dahil edilmesi, idari personelin veya bölüm başkanlığının tüm projeleri gözlemleyebileceği tepe yönetim panelleri mevcut fazın sınırları dışında bırakılmıştır. Ayrıca, öğrenci işleri otomasyon sistemleriyle (OBS) doğrudan veri entegrasyonu bulunmamaktadır. Teknolojik açıdan sistemin tamamen modern web tarayıcıları üzerinden çalışacak şekilde tasarlanmış olması ve bağımsız, yerleşik (native) bir mobil uygulama versiyonunun olmaması araştırmanın diğer sınırlılıklarındandır.

# BÖLÜM II: YÖNTEM

## 2.1. Araştırma Modeli
Bu çalışmanın yürütülmesinde ve sistemin geliştirilmesinde yazılım mühendisliği disiplinlerinden "İteratif (Yinelenen) ve Artırımlı Çevik (Agile) Geliştirme Modeli" benimsenmiştir. Bu model sayesinde başlangıçta katı ve esnetilemez gereksinimler belirlemek yerine, gereksinimlerin zaman içinde değişebileceği öngörülmüştür. Proje, küçük ve yönetilebilir "Sprint" (koşu) döngüleri halinde ele alınmış; her bir döngüde planlama, analiz, tasarım, geliştirme, test ve dağıtım aşamaları tekrar edilmiştir. Yazılım modüllerinin bağımsız olarak test edilip yayına alınabilmesi, geliştirme sürecindeki aksaklıkları minimize etmiştir.

Yazılımın mimari modellemesinde ise endüstri standardı olan "Clean Architecture" (Temiz Mimari) ve "Domain-Driven Design" (Alan Odaklı Tasarım - DDD) yaklaşımları kullanılmıştır. Clean Architecture, yazılımın çekirdek iş mantığını (Domain Layer); veritabanı, kullanıcı arayüzü ve dış kütüphanelerden izole ederek bağımlılık yönünü (Dependency Rule) sadece içe doğru kurgular. Bu tasarım tercihi sayesinde sistemin sürdürülebilirliği, modülerliği ve test edilebilirliği (Unit Testing) maksimum seviyeye çıkarılmış, gelecekte veritabanı (PostgreSQL'den SQL Server'a geçiş gibi) veya önyüz teknolojilerinde (React'ten Angular'a geçiş gibi) yapılabilecek muhtemel değişikliklerin çekirdek kodu etkilememesi kesin olarak güvence altına alınmıştır.
*(Not: Bu kısıma "Clean Architecture Katmanlarını Gösteren Şema (İç içe halkalar)" resmi ekleyebilirsin.)*

## 2.2. Evren ve Örneklem/Çalışma Grubu/Katılımcılar
Araştırmanın hedef evreni, Türkiye'deki üniversitelerin özellikle mühendislik, fen bilimleri ve teknoloji fakültelerinde lisans veya yüksek lisans düzeyinde bitirme tezi, tasarım projesi veya bitirme çalışması yürüten tüm öğrenciler ile onlara akademik danışmanlık hizmeti veren öğretim elemanlarıdır. Evrenin bu denli geniş tutulması, sistemin ileride sadece spesifik bir bölüm için değil, üniversitenin tüm fakülteleri için genellenebilir (generic) olmasını sağlama hedefine dayanmaktadır.

Araştırmanın çalışma grubunu (örneklemini) ise sistemin konsept doğrulaması (Proof of Concept) ve laboratuvar ortamında kullanıcı testleri (UAT) aşamasında katkı sağlayan 4. sınıf bilgisayar/yazılım mühendisliği öğrencileri ve onların proje danışmanları oluşturmaktadır. Sistemin farklı dijital okuryazarlık seviyelerindeki, farklı yaş gruplarındaki akademik personeller tarafından test edilmesi, arayüzün (UI) çok daha sezgisel (intuitive) ve kullanıcı dostu (user-friendly) hale getirilmesi için kritik bir geri bildirim döngüsü (feedback loop) yaratmıştır.

## 2.3. Veri Toplama Aracı/Araçları
Çalışmanın veri toplama ve problemi tanımlama sürecinde birden fazla kalitatif yöntem karma olarak kullanılmıştır:
- **Literatür Taraması:** Akademik eğitim teknolojileri, öğrenci yönetim sistemleri ve bulut tabanlı ödev teslim platformları (LMS) üzerine yayınlanmış uluslararası makalelerin sistematik analizi.
- **Doküman ve Arşiv Analizi:** Geçmiş akademik yıllara ait danışman-öğrenci e-posta trafiklerinin, geri bildirim notlarının ve form yapılarının (bilgi güvenliği kurallarına riayet edilerek anonim bazda) incelenmesi. Bu analiz, özellikle belgelerin nasıl isimlendirildiği ve versiyon karmaşasının nasıl doğduğu konusunda çok değerli veriler sağlamıştır.
- **Odak Grup Görüşmeleri (Focus Groups):** Sistem tasarımına başlamadan önce potansiyel son kullanıcılarla (danışmanlar ve mezun adayları) yapılan yarı yapılandırılmış görüşmeler.
- **Senaryo Analizi ve Kullanıcı Hikayeleri (User Stories):** Kullanıcı beklentilerini davranışsal olarak modelleyebilmek için hazırlanan senaryolar ve "Bir öğrenci olarak sisteme girdiğimde X işlemini yapabilmek istiyorum" formundaki fonksiyonel gereksinim listeleri.
*(Not: Bu kısıma "Kullanıcı Senaryolarını Gösteren Use Case Diyagramı" resmi ekleyebilirsin.)*

## 2.4. Verilerin Toplanması
Verilerin toplanması aşamasında öncelikle mevcut süreçlerde yaşanan "Darboğazlar" (Bottlenecks) saha gözlemleriyle tespit edilmiştir. Çevrimiçi akademik veri tabanlarında (Google Scholar, ResearchGate, IEEE Xplore, arXiv vb.) taramalar yapılmıştır. Danışman öğretim üyelerinin en çok hangi konularda zaman ve enerji kaybettiği (doğru dosya sürümünü bulma zorluğu, öğrencinin bir önceki haftaki performansını hatırlama gereksinimi, öğrencinin projeye ayırdığı mesaiyi ölçememe vb.) tek tek listelenmiştir. Elde edilen tüm bu nitel ve gözlemsel veriler sistematize edilmiş; önce Epiklere (Epics), ardından parçalanarak detaylı görev kartlarına ve nihayetinde "Yazılım Gereksinim Belirtimi" (Software Requirements Specification - SRS) adlı formal bir mühendislik dokümanına dönüştürülerek toplanmıştır.

## 2.5. Verilerin Analizi
Toplanan saha verileri ve gereksinim belgeleri yazılım sistem analizi araçlarıyla çözümlenmiştir. Bu analiz neticesinde APTYS sisteminin; "Kullanıcı ve Rol Yönetimi", "Başvuru ve Onay Modülü", "Haftalık İlerleme Raporu ve Gantt Planlayıcı", "Dosya Arşivi", "Bildirim ve Mesajlaşma Merkezi" ve "Danışman Değerlendirme Portalı" olmak üzere altı ana modüle/servise ayrılması gerektiği bilimsel olarak saptanmıştır.

Sistem analizi aşamasında, veritabanındaki tabloların (Entities) birbirleriyle olan yapısal ilişkileri (Bir-Çok, Çoka-Çok gibi) Veritabanı Varlık-İlişki (Entity-Relationship / ER) diyagramları kullanılarak tasarlanmıştır. Verilerin istemci (Frontend) ile sunucu (Backend) arasındaki çift yönlü akışı ise RESTful mimari prensiplerine uygun olarak Unified Modeling Language (UML) diyagramları ile modellenmiş ve uç noktalar (API Endpoints) bu veri modellerine dayanarak standardize edilmiştir.

# BÖLÜM III: BULGULAR

İhtiyaç analizleri, gereksinim belirleme ve yoğun mimari tasarım süreçleri sonucunda Akademik Proje Takip ve Yönetim Sistemi (APTYS) teoriden pratiğe dökülerek başarıyla kodlanmıştır. Sistemin arka ucundan (backend) kullanıcıya temas eden ön yüzüne (frontend), veritabanı tasarımlarından her bir modülün detaylı iç işleyişine kadar elde edilen tüm fonksiyonel bulgular bu bölümde kapsamlı olarak açıklanmıştır.

## 3.1. Sistem Mimarisi ve Backend Tasarımı
Sistem bağımlılıkların yönünün sıkı bir disiplinle izole edildiği Clean Architecture yapısıyla tasarlanmıştır. Geliştirilen Backend (.NET 8 C#) üç farklı projeden (katmandan) meydana gelmektedir:

**APTYS.Core Katmanı:** 
Hiçbir web çatısına, veritabanı sağlayıcısına ya da dış kütüphaneye bağımlılığı olmayan, sistemin en saf, en yalıtılmış çekirdeğidir. Projenin varlıkları (Entities) olan `Kullanici.cs`, `Rol.cs`, `ProjeBasvurusu.cs` gibi sınıflar burada yer alır. Ayrıca istemci ile sunucu arasında veri taşımakta kullanılan ve güvenlik açısından sadece istenen alanları barındıran DTO'lar (Data Transfer Objects - `KayitBilgileri.cs`, `GirisBilgileri.cs`, `MesajGonderDto.cs`) da bu katmandadır. Son olarak `IAuthService` veya `IDogrudanMesajService` gibi arayüzler (Interfaces), iş mantığının "ne" yapacağını kurallar silsilesi olarak tanımlar.

**APTYS.Infrastructure Katmanı:**
Veritabanı etkileşimi, Entity Framework Core işlemleri ve dış servislerle konuşan somut kodların yer aldığı altyapı katmanıdır. `ApplicationDbContext` sınıfı üzerinden PostgreSQL veritabanı bağlantıları yürütülür. Şifre hashleme, JWT (JSON Web Token) üretimi, veritabanı CRUD (Create, Read, Update, Delete) operasyonlarını gerçekleştiren `AuthService` veya `DogrudanMesajService` gibi somut iş sınıfları burada kodlanmıştır. Veritabanının Code-First yöntemiyle oluşturulmasını sağlayan tüm "Migration" (Göç) kayıtları bu katmanın sorumluluğundadır.

**APTYS.API Katmanı:**
İnternete açılan, HTTP protokolü üzerinden Frontend ile haberleşen sunum katmanıdır. `AuthController`, `MesajController`, `ProjeController` gibi sınıflar (Endpoints) üzerinden gelen JSON isteklerini (Requests) karşılar, Core'daki DTO'lar vasıtasıyla Infrastructure'daki servislere iletir ve sonuçları JSON olarak Frontend'e döner. Güvenlik konfigürasyonları, Dependency Injection (Bağımlılık Enjeksiyonu) bağlamaları ve Cross-Origin Resource Sharing (CORS) politikaları uygulamanın çalışmaya başladığı `Program.cs` içerisinde tanımlanmıştır.

## 3.2. Veritabanı Yapısı ve İlişkisel Modelleme
Sistemde gereksiz veri tekrarını ve anormallikleri önlemek amacıyla veritabanı ileri düzeyde normalize edilerek tasarlanmıştır. Veritabanı yönetim sistemi (RDBMS) olarak açık kaynaklı, ACID uyumlu ve yüksek güvenlikli yapısından dolayı PostgreSQL seçilmiştir.

- **Kimlik ve Güvenlik Tabloları:** `Kullanicilar` tablosu, Microsoft'un yerleşik ASP.NET Identity yapısından türetilerek genişletilmiştir. Bu tabloya, varsayılan alanlara (Id, Email, PasswordHash, SecurityStamp) ek olarak `AdSoyad` bilgisi (Column) entegre edilmiştir. Parolalar asla düz metin (plain text) olarak saklanmaz, PBKDF2 algoritmasıyla güvenli şekilde hash'lenir.
- **Rol Yetkilendirme (RBAC):** `Roller` tablosunda "Student", "Advisor" ve "Admin" rolleri yer alırken; bu rollerin kullanıcılarla eşlenmesi çoka-çok ilişki yapısına sahip `KullaniciRolleri` bağlayıcı tablosu (Join Table) ile çözülmüştür. Sistemin ilk ayağa kaldırılması aşamasında `DbInitializer` adlı bir tohumlama (Seeder) servisi, temel rolleri ve yönetici hesabını veritabanına otomatik olarak ekler.
- **Operasyonel Tablo İlişkileri:** Veritabanında `Projeler`, `ProjeBasvurulari`, `HaftalikRaporlar`, `ProjeDosyalari`, `DanismanGeriBildirimleri` ve `DogrudanMesajlar` tabloları yer almaktadır. Örneğin, bir "Öğrenci"nin sahip olduğu bir "Proje" (1:1 ilişki); proje boyunca üretilmiş çok sayıda "Haftalık Rapor" (1:N ilişki) içerebilir. Ancak veri tutarlılığını sağlamak maksadıyla, her "Haftalık Rapor" için danışman tarafından eklenecek "Geri Bildirim", veritabanında `RaporId` üzerinde tanımlı "Unique Index" ile 1:1 ilişki olarak kısıtlanmış ve bir rapora kazara ikinci bir geri bildirim girilmesi engellenmiştir.
*(Not: Bu kısıma "PostgreSQL ER Veritabanı İlişki Diyagramı" resmi ekleyebilirsin.)*

## 3.3. Frontend (Ön Uç) Mimarisi
Kullanıcı arayüzü, tamamen bileşen tabanlı (component-based) yapısı ve Virtual DOM mekanizması sayesinde mükemmel tepkisellik (reactivity) sunan React framework'ü ve TypeScript dili kullanılarak geliştirilmiştir. Proje derleme aracı olarak Webpack yerine yeni nesil ve çok daha hızlı olan Vite tercih edilmiştir. Sistem mimarisine ait bulgular:

- **Durum Yönetimi (State Management):** Giriş yapan kullanıcı bilgileri (Token) ve oturum verileri React `Context API` (`AuthContext.tsx`) üzerinden global olarak yönetilmektedir. Oturum süresi (JWT Expiration) dolduğunda sistem kullanıcıyı güvenli bir şekilde çıkışa zorlar (Auto Logout).
- **HTTP İstemcisi ve Interceptor:** Sunucu ile iletişim Axios kütüphanesi üzerinden yürütülür (`mesajApi.ts`, `projeApi.ts` vb). Kurulan "Interceptor" (Araya Girici) mimarisi sayesinde, kod tekrarına gerek kalmadan, tarayıcı belleğinde (Local Storage) tutulan JWT token'ı, giden tüm isteklerin "Authorization" header'ına otomatik olarak "Bearer" formatında eklenir.
- **Rota Koruması (Routing & Protected Routes):** Giriş yapmamış kullanıcıların sistemin iç kısımlarına erişimi engellenmiş, rol bazlı `ProtectedRoute.tsx` yapısı ile yalnızca yetkisi olan sayfalar (Dashboard, Mesajlar vb.) render edilecek şekilde bir bariyer kurulmuştur.
- **UI/UX Tasarım Dili:** Kullanıcı deneyimini akademik bir ciddiyetle yansıtmak amacıyla "Navy-Gold" (Lacivert-Altın) renk paleti seçilmiş, tipografide Source Serif 4 ve Inter yazı tipleri harmanlanmıştır. Arayüz bileşenlerinde (Card, Modal, Button) tutarlılık sağlanmış ve veri taşkınları (overflow) CSS düzenlemeleriyle güvence altına alınmıştır.
*(Not: Bu kısıma "APTYS Login veya Register Ekranı" resmi ekleyebilirsin.)*

## 3.4. Modüllerin İşleyişi ve Fonksiyonel Çıktılar
Yapılan geliştirmeler sonucunda kullanıma sunulan entegre modüller ve bunların işleyiş algoritmaları aşağıda detaylandırılmıştır:

**Kimlik Doğrulama ve Rol Mekanizması:** 
Kullanıcıların sisteme güvenle giriş yapmasını sağlayan "Token-Based" (Jeton Tabanlı) bir sistemdir. `POST /api/auth/login` isteği sonrası veritabanı şifreyi doğrularsa sunucu; `sub` (Id), `email`, `FullName` ve `role` bilgilerini (Claims) kriptografik olarak imzaladığı bir JSON Web Token (JWT) oluşturur. Uygulamaya kayıt olan her yeni hesap, varsayılan (default) olarak "Student" rolüne atanmaktadır.

**Proje Başvuru ve Danışman Onay Modülü:** 
Sürecin sıfır noktasıdır. Öğrenciler proje tekliflerini (Başlık, Amaç, Kullanılacak Teknolojiler) doldurarak danışmana iletir. DTO validasyonları (Data Annotations) sayesinde eksik veya hatalı form gönderimleri API katmanında reddedilir. Danışman, Dashboard üzerinden bekleyen başvuruları tek bir liste halinde görür, içeriğini inceler ve "Onayla" veya "Reddet" durum atamasını gerçekleştirerek projenin statüsünü günceller.
*(Not: Bu kısıma "Öğrenci proje başvuru formu ve Danışman onay listesi" resmi ekleyebilirsin.)*

**Haftalık İlerleme Raporu ve Gantt Planlayıcı:** 
Sistemin takibe olanak sağlayan atardamarıdır. Öğrenciler haftalık metin raporlarını ekler, düzenler veya silebilir. Veritabanından çekilen raporlar, zaman çizelgesi (Timeline) UI bileşeninde kronolojik olarak ters sıralamayla ("son eklenen en üstte") dizilir. En yenilikçi bileşen olan Gantt Görev Planı sayesinde, dönemin başında planlanan görev dağılımları görsel bir takvime işlenir. API'lerden alınan "Planlanan İlerleme" (Gantt görevleri) ile "Gerçekleşen İlerleme" (haftalık girilen raporlar) verileri kıyaslanarak, öğrencinin performans grafiği anlık olarak panellere çizilir. Böylelikle projede geri kalınan (sapma yaşanan) haftalar kolaylıkla tespit edilir.
*(Not: Bu kısıma "Gantt şeması ve haftalık ilerleme ekranı" resmi ekleyebilirsin.)*

**Dosya ve Belge Yönetim Arşivi:** 
Öğrencilerin projelerine ait sunum (PPTX), metin (DOCX), kod dosyaları ve rapor çıktılarını yükledikleri modüldür. "Haftalık Raporlarım" içerisinden entegre çalışan bu yapıda her yüklenen dosya veritabanına `HaftaNo` etiketiyle yazılır. Böylece hangi dosyanın projenin hangi fazına ait olduğu şüpheye yer bırakmaksızın arşivlenir. Geliştirme aşamasında Core katmanı doğrudan .NET `IFormFile` bağımlılığından kurtarılmış; büyük dosyaların sunucu belleğini kilitlemesini (Memory Leak) önlemek için parçalı "Stream" (Akış) tabanlı bir upload (yükleme) altyapısı yazılmıştır.
*(Not: Bu kısıma "Dosya yükleme ve listeleme arayüzü" resmi ekleyebilirsin.)*

**Danışman Geri Bildirim ve Değerlendirme Sistemi:** 
Danışmanların onaylı projelere ait raporları inceledikten sonra değerlendirmelerini sisteme girdiği bileşendir. Bir rapor için "Yeterli", "Eksik" veya "Revize Edilmeli" statüleri (Enum) belirlenebilir. Veritabanı bütünlüğünü korumak için, ilgili rapor ID'sine tekrar değerlendirme yapıldığında yeni bir kayıt oluşturmak yerine, mevcut kayıt "Upsert" (Update/Insert) tekniğiyle güncellenir. Öğrenci tarafında ise bu notlar ve revizyon istekleri ilgili raporun hemen altına eklenerek mükemmel bir bağlamsal (contextual) okuma deneyimi sunulur.
*(Not: Bu kısıma "Danışman değerlendirme ve geri bildirim paneli" resmi ekleyebilirsin.)*

**Sistem İçi Duyuru ve Doğrudan Mesajlaşma (Direct Messaging):** 
Geleneksel eğitim süreçlerinde WhatsApp, Telegram veya kişisel e-postalar üzerinden yürütülen kaotik akademik iletişimi kurumsal bir çerçeveye oturtan modüldür. İki farklı mimari barındırır:
1.  *Duyurular (Announcements):* Danışmanın onaylı tüm öğrencilerine yayınladığı tek yönlü (Broadcast) bildirimlerdir. Dashboard'da bildirim ikonuyla (Notification Badge) gösterilir.
2.  *Doğrudan Mesajlaşma:* Öğrenci ile danışman arasında gerçek zamanlıya yakın işleyen birebir (1:1) mesajlaşma ekranıdır (`/dashboard/mesajlar`). `DogrudanMesaj` veri yapısı ve `MesajController` üzerinden yürüyen bu yapıda güvenlik kontrolleri sıkılaştırılmıştır; sistem, mesaj gönderilmeden önce iki kullanıcının birbirine resmi olarak atanmış (Danışman-Öğrenci) olup olmadığını denetler. Mesajların karşı tarafa ulaşıp okunup okunmadığı durumu da (Read Receipts) veritabanına işlenerek iletişim kalitesi artırılır.
*(Not: Bu kısıma "Öğrenci-Danışman doğrudan mesajlaşma ekranı" resmi ekleyebilirsin.)*

# BÖLÜM IV: SONUÇ, TARTIŞMA VE ÖNERİLER

## 4.1. Sonuç
Bu bitirme projesi kapsamında, üniversite öğrencilerinin tez ve bitirme çalışmalarını tek bir portaldan, kurumsal bir disiplin ve şeffaflık içerisinde yönetmelerini sağlayan Akademik Proje Takip ve Yönetim Sistemi (APTYS) tasarlanmış, başarıyla kodlanmış ve test edilmiştir. Sistem; yetki yönetimi, proje başvurusu, dosya arşivleme, mesajlaşma, bildirim mekanizmaları ve görsel Gantt planlama yeteneklerini uçtan uca barındıran tam donanımlı bir ürün olarak hayata geçirilmiştir.

Proje geliştirme aşamasında modern endüstri standardı olan Clean Architecture modelinin benimsenmesi ve katmanlı yapının kusursuz bir şekilde ayrıştırılması sayesinde sistem son derece ölçeklenebilir, modüler ve güvenli bir altyapıya kavuşmuştur. Dağınık e-posta arşivlerinden kaynaklanan belge kayıpları, dış iletişim uygulamalarındaki akademik olmayan iletişim üslubu ve performans değerlendirmesindeki belirsizlikler, APTYS'nin getirdiği dijital otomasyon ve "zaman damgalı (timestamp)" log kayıtları ile tamamen ortadan kaldırılmıştır. Proje adımlarının görselleştirilmesi öğrenciye bir mühendis gibi zaman ve görev yönetimi yapma becerisi aşılarken, danışmana da dönemsel performansı objektif metrikler eşliğinde değerlendirme yeteneği sunmuştur.

## 4.2. Tartışma
Literatürde yer alan benzer web tabanlı otomasyonlar ve yönetim sistemleri incelendiğinde; Babatunde ve ark. (2025) tarafından yükseköğretim kurumları için yapılan Git tabanlı proje teslim sisteminin, sadece kod versiyonlama ve teslimat (submission) perspektifinden başarılı olduğu, ancak öğrencilerin danışmanla olan sosyal ve akademik iletişimi ile haftalık raporlama yönünden oldukça zayıf kaldığı görülmüştür. Geliştirilen APTYS sistemi, sadece salt dosya teslimine odaklanmayıp, Gantt tabanlı hedef yönetimini "Doğrudan Mesajlaşma" sistemiyle harmanlayarak literatürdeki benzerlerinden açık ara farklı bir kullanıcı deneyimi (UX) ortaya koymuştur. 

Falebita (2022) çalışmasında öğrencilerin verilerinin korunması hususunda vurgulanan Rol Tabanlı Erişim Kontrolü (RBAC) standartları, APTYS'de JWT (JSON Web Token) kimlik doğrulama mimarisi kullanılarak çok daha katı, oturum-bağımsız (stateless) bir güvenlik katmanı seviyesine çıkarılmış, böylelikle öğrenci ve danışman verileri mükemmel bir şekilde izole edilmiştir. Chibueze (2021) araştırmasında ortaya konulan "aşama bazlı değerlendirme" felsefesi de, sistemdeki hafta numaralarına dayalı rapor statü atama (Eksik/Revize vb.) mantığıyla birebir örtüşmekte ve literatürdeki en iyi uygulamaları (best-practices) desteklemektedir.

## 4.3. Öneriler
Kapsamlı mimari tasarımı sayesinde, geliştirilen APTYS platformunun mevcut durumda temel ve orta seviye tüm akademik yönetim gereksinimlerini karşıladığı laboratuvar ortamında kanıtlanmıştır. Ancak sistemin ölçeğini tüm üniversite kampüsüne yaymak ve gelecekteki sürümlerini (versiyonlarını) daha akıllı bir platforma dönüştürmek üzere alandaki araştırmacılara şu geliştirme adımları önerilmektedir:

- **Kısa Vadeli Öneriler:** Mevcut mesajlaşma altyapısının geleneksel RESTful HTTP istekleri (Polling) yerine WebSockets veya SignalR protokolleri ile güncellenerek, sayfayı manuel yenilemeye gerek kalmadan iki yönlü (Bi-directional), gerçek zamanlı (Real-time) çalışan bir mesajlaşma ortamına geçirilmesi. Ayrıca mesaj kutusu içerisinden anında dosya (ek) ve resim gönderim özelliğinin eklenmesi.
- **Orta Vadeli Öneriler:** Çok sayıda mesaj ve haftalık raporun oluşturabileceği yığınsal karmaşıklığı önlemek adına, spesifik bir yoruma yanıt verme (thread / alt konuşma / nested comments) mekanizmasının veri tabanına işlenmesi. Danışmanların rapor okuma sürelerini, öğrencilere ortalama yanıt verme hızlarını hesaplayan Hizmet Seviyesi Sözleşmesi (SLA) metriklerini içeren ve doğrudan dekanlıklar veya bölüm başkanlıkları için tasarlanmış izleme panellerinin (Analytics Dashboard) sisteme entegre edilmesi.
- **Uzun Vadeli Öneriler (Yapay Zeka ve Mobilite):** Sistem arka ucuna Makine Öğrenmesi (Machine Learning) ve Doğal Dil İşleme (NLP) API'leri eklenerek; haftalık yüklenen rapor metinlerinin kendi içlerinde veya internetteki akademik havuzlarda otomatik olarak intihal (benzerlik/plagiarism) taramasından geçirilmesi. Ayrıca web uygulamasının iş kurallarına birebir bağlı kalarak, Flutter veya React Native kullanılarak Android/iOS işletim sistemleri için yerleşik (native) mobil uygulama sürümlerinin yayınlanması hedeflenmektedir.

# KAYNAKÇA

Babatunde, O., Ayodabo, T. ve Raqibul, R. (2025). Improving assignment submission in higher education through a git-enabled system: An iterative case study. *arXiv preprint arXiv:2510.06363*.

Chikwendu Ugboaja, U. (2021). Web-based student project management system: A tetfund institution-based research report. *International Journal of Current Science Research and Review*.

Falebita, O. S. (2022). Secure web-based student information management system. *arXiv preprint arXiv:2211.00072*.

Inc. Meta Platforms. (2023). React: Official Documentation. Meta.

Microsoft. (2023). ASP.NET Core Documentation. Microsoft Corporation.

Microsoft. (2023). Entity Framework Core Documentation. Microsoft.

PostgreSQL Global Development Group. (2023). PostgreSQL Official Documentation. PostgreSQL.

# ÖZGEÇMİŞ

Buraya öğrenciye ait kişisel bilgiler, temel iletişim verileri, lise ve üniversite eğitim geçmişi, teknik becerileri, staj tecrübeleri ve daha önce akademik-profesyonel hayatta yer aldığı projeleri özetleyen, kronolojik bir özgeçmiş metni yazılmalıdır.
*(Not: Bu kısıma öğrenciye ait "Vesikalık Fotoğraf" ekleyebilirsin.)*
