
KÜTAHYA SAĞLIK BİLİMLERİ ÜNİVERSİTESİ MÜHENDİSLİK VE DOĞA BİLİMLERİ FAKÜLTESİ



10 Aralık 2025







Akademik Proje Takip ve Yönetim Sistemi





Bünyamin Erdoğan	2218121046
 
1	TANITIM
Üniversitelerde gerçekleştirilen bitirme projeleri, öğrencilerin lisans eğitimleri boyunca edindikleri teorik bilgileri uygulamaya dönüştürdükleri, analitik düşünme ve problem çözme becerilerini geliştirdikleri en önemli akademik süreçlerden biridir. Ancak bu süreç, yalnızca proje üretmekten ibaret değildir; aynı zamanda proje başvurusundan danışman onayına, haftalık ilerleme raporlarının düzenli olarak paylaşılmasından dosya yüklemeye, geri bildirim alınmasından final raporunun sunumuna kadar çok aşamalı, disiplinli ve takip gerektiren bir yapıya sahiptir. Bu nedenle proje yönetim süreçlerinin düzenli, izlenebilir ve şeffaf olması hem öğrenciler hem de danışman öğretim üyeleri için kritik öneme sahiptir. Geleneksel yöntemlerle yürütülen proje yönetim süreçlerinde sıklıkla karşılaşılan çeşitli sorunlar bulunmaktadır. Örneğin öğrencilerin raporlarını e-posta yoluyla iletmesi, danış- manların dosya yoğunluğu nedeniyle geçmiş raporları takip etmekte zorlanması, farklı ile- tişim kanallarında yapılan geri bildirimlerin kaybolması, proje adımlarının hangi aşamada olduğunun izlenememesi ve belge bütünlüğünün bozulması gibi problemler, sürecin verim- liliğini düşürmektedir. Ayrıca yüz yüze iletişim gerektiren birçok işlem, zaman yönetimini zorlaştırmakta ve hem öğrenci hem de danışman açısından gereksiz iş yükü oluşturmak- tadır. Bu nedenle proje sürecinin dijital bir platform üzerinden yürütülmesi önemli bir
gereklilik hâline gelmiştir.
Bu gereksinim doğrultusunda “Akademik Proje Takip ve Yönetim Sistemi (APTYS)” adıyla bir web tabanlı platformun geliştirilmesi planlanmaktadır. Bu sistemin temel amacı, akademik proje süreçlerini tek bir çatı altında toplamak, süreçleri dijitalleştirmek, ileti- şimi kolaylaştırmak ve proje yönetimini daha düzenli bir yapıya kavuşturmaktır. Sistem, iki temel kullanıcı rolü üzerinden çalışacaktır: öğrenci ve danışman. Öğrenciler sistem üzerinden proje başvurusu yapabilecek, proje konularını sisteme kaydedebilecek, haftalık ilerleme raporlarını yükleyebilecek, proje adımlarında tamamladıkları görevleri işaretle- yebilecek ve proje dosyalarını danışmanlarıyla paylaşabilecektir. Danışmanlar ise tüm bu süreci gerçek zamanlı olarak izleyebilecek, yüklenen her raporu görüntüleyebilecek, öğ- rencilerin ilerlemesini değerlendirebilecek ve geri bildirim verebilecektir. Böylece hem öğ- rencilerin sorumluluk bilincinin artması hem de danışmanların öğrenciyi daha etkin bir biçimde yönlendirebilmesi sağlanacaktır.
Sistem, modern yazılım geliştirme prensipleri doğrultusunda tasarlanacaktır. Backend tarafında ASP.NET Core MVC mimarisi [5], veritabanı tarafında PostgreSQL[3] ve veri yönetiminde Entity Framework Core[6] kullanılacaktır. Kimlik doğrulama ve yetkilen- dirme süreçleri ASP.NET Identity ile yürütülecek, kullanıcı arayüzü ise React[4] ile geliş- tirilecektir. Sistemde ayrıca proje ilerlemesinin görsel olarak takip edilebilmesi amacıyla grafik kütüphaneleri, bildirim mekanizmaları için e-posta altyapısı ve sistem içi mesaj- laşma bileşenleri de yer alacaktır. Bu sayede kullanıcı dostu, performanslı ve sürdürülebilir bir proje yönetim altyapısının sunulması hedeflenmektedir.
 
Bu raporun devamında literatürde yer alan benzer çalışmalar incelenmekte, bu çalış- maların bulgularından elde edilen sonuçlar değerlendirilmektedir. Ardından projede kul- lanılan teknolojiler ayrıntılı biçimde açıklanmaktadır. Bu yapının, geliştirilecek sistemin teorik arka planını güçlendirmesi ve akademik çerçevesini oluşturması amaçlanmaktadır.

2	LİTERATÜR TARAMASI
Akademik proje yönetim sistemlerine yönelik literatür incelendiğinde, özellikle son yıl- larda dijital platformların proje süreçlerini daha verimli hâle getirdiği, belge yönetimini kolaylaştırdığı ve danışman–öğrenci iletişimini güçlendirdiği görülmektedir. Bu alanda ge- liştirilen sistemlerin büyük bir bölümü, proje süreçlerinin merkezi bir platform üzerinden takip edilmesini sağlamakta; böylece süreç şeffaflığı, veri bütünlüğü ve zaman yönetimi konularında önemli iyileştirmeler sunmaktadır. Literatürde yer alan çalışmalar arasından konuya en yakın üç çalışma öne çıkmakta ve APTYS sisteminin tasarım sürecine doğrudan katkı sağlamaktadır.
Bu çalışmalardan ilki Babatunde ve arkadaşları[1] tarafından gerçekleştirilen araştır- madır. Bu araştırmada yükseköğretimde proje teslim süreçlerinde yaşanan aksaklıkların giderilmesi amacıyla Git tabanlı bir proje yönetim sistemi tasarlanmıştır. Çalışmada öğ- rencilerin projelerini belirlenen tarihlerde yükleyebilmesi, danışmanların tüm değişiklikleri izleyebilmesi ve geri bildirim döngülerinin hızlandırılması gibi hedefler gerçekleştirilmiş- tir. Araştırmanın önemli bir bulgusu, sürüm kontrolü tabanlı sistemlerin belge kaybını ortadan kaldırması ve proje ilerleme sürecini daha şeffaf hâle getirmesidir. Kullanıcı geri bildirimleri doğrultusunda geliştirilen bu sistemin etkili olduğu ve projelerin daha düzenli ilerlediği belirtilmiştir. APTYS sisteminin dosya yönetimi ve rapor güncellemelerinin iz- lenebilirliği noktasında bu çalışmadan önemli ölçüde esinlenilmiştir.
İkinci çalışma Falebita[2] tarafından geliştirilen güvenli öğrenci bilgi yönetim sistemi- dir. Bu araştırmada web tabanlı öğrenci sistemlerinin güvenlik gereksinimleri analiz edil- miş ve Laravel tabanlı bir uygulama geliştirilmiştir. Çalışmada özellikle rol tabanlı erişim denetimi, kullanıcı doğrulama süreçleri ve OWASP standartlarına uygun güvenlik önlem- leri vurgulanmıştır. Sistem, öğrenci bilgilerinin yetkisiz kişilerce erişilmesini engellemekte ve veri bütünlüğünü korumaktadır. Akademik proje süreçlerinde öğrencilerin projeye iliş- kin belgelerinin güvenli bir ortamda saklanması kritik olduğundan, bu çalışma APTYS projesinin güvenlik mimarisinin oluşturulmasında temel bir referans noktası olmuştur.
Üçüncü çalışma ise Chibueze[7] tarafından yapılan web tabanlı öğrenci proje yönetim sistemi geliştirme çalışmasıdır. Bu araştırmada öğrencilerin proje önerisi sunabilmesi, iler- leme raporlarını yükleyebilmesi, danışmanların bu raporları değerlendirebilmesi ve proje sürecinin haftalık adımlar hâlinde takip edilebilmesi sağlanmıştır. Çalışmada SSADM yön- temi uygulanmış ve öğrenci–danışman iletişiminin sistematik bir yapıya kavuştuğu belir- tilmiştir. Araştırma, proje süreçlerinde düzen, izlenebilirlik ve aşamalı ilerleme takibinin
 
önemine işaret etmektedir. APTYS sistemi de benzer şekilde haftalara bölünmüş proje adımları içermekte ve öğrenci sorumluluklarını artıran bir yapıya sahiptir.
Bu üç çalışma birlikte değerlendirildiğinde akademik proje yönetim sistemlerinin te- mel bileşenlerinin güvenlik, proje adımlarının izlenebilirliği, belge yönetimi, kullanıcı yet- kilendirmesi ve geri bildirim mekanizmaları olduğu görülmektedir. Literatürdeki bulgular, geliştirilecek olan APTYS sisteminin bu bileşenleri modern ve ölçeklenebilir bir teknoloji altyapısı ile bir araya getirmesi gerektiğini göstermektedir. Dolayısıyla proje tasarımı ya- pılırken mevcut sistemlerde karşılaşılan eksiklikler dikkate alınmış, kullanıcı deneyimini artıracak güncel yaklaşımlar benimsenmiş ve literatürden elde edilen bulgular uygulamaya yansıtılmıştır.

3	KULLANILAN ARAÇLAR VE YÖNTEMLER
Bu bölümde Akademik Proje Takip ve Yönetim Sistemi (APTYS) için oluşturulan iş listeleri, bu işlerin hangi teknolojilerle ve yöntemlerle geliştirileceği, kullanılan araçların seçilme nedenleri ve uygulanma süreçleri ayrıntılı olarak açıklanmaktadır. Sistem, birbirin- den bağımsız modüller hâlinde tasarlanmış olup, her modül kendi işlevini yerine getiren yazılım bileşenlerinden oluşmakta ve bu bileşenlerin bir araya gelmesiyle bütüncül bir proje yönetim platformu ortaya çıkmaktadır. Modüler yapı tercih edilerek hem geliştirme sürecinde esneklik sağlanması hem de ileride yapılacak güncelleme ve genişletme çalışma- larının daha kolay yürütülebilmesi hedeflenmiştir. Her bir modül; kullanılan programlama dili, veritabanı altyapısı, çalışacağı ortam, entegrasyon yöntemi ve bu teknolojilerin se- çilme gerekçeleri dikkate alınarak tasarlanmıştır.

3.1	Kullanıcı Yönetimi ve Kimlik Doğrulama Modülü
Bu modül, sistemde yer alan öğrenci ve danışman rollerinin güvenli bir şekilde giriş yap- masını, kimlik bilgilerinin doğrulanmasını ve yalnızca yetkili oldukları alanlara erişme- lerini sağlayan çekirdek güvenlik bileşenidir. Modülün geliştirilmesinde sunucu tarafında ASP.NET Core Identity altyapısı ve C# programlama dili kullanılmakta, kullanıcı veri- leri ise PostgreSQL veritabanında saklanmaktadır. ASP.NET Core Identity; kullanıcı adı, e-posta, parola gibi temel bilgiler yanında, rol ve yetki yönetimi, şifre hashleme, parola sıfırlama, iki aşamalı doğrulama gibi güvenlik unsurlarını da gömülü olarak sunmakta- dır. Bu yapı, şifrelerin düz metin yerine kriptografik olarak güvenli hash algoritmaları ile saklanmasına olanak tanımakta ve olası veri ihlallerinde kullanıcı parolalarının ifşa olma riskini azaltmaktadır. PostgreSQL ise ACID uyumlu yapısı ve güçlü bütünlük kısıtları sa- yesinde kullanıcı bilgilerinin tutarlı ve güvenilir şekilde saklanmasına imkân vermektedir. Modül uygulamada; kayıt olma, giriş yapma, parola yenileme, rol bazlı erişim kontrolü ve oturum yönetimi fonksiyonlarını içermekte; böylece sistem genelinde tüm diğer modüllerin
 
güvenli bir şekilde kullanılabilmesi için temel bir kimlik doğrulama katmanı sunmaktadır.

3.2	Proje Başvuru ve Onay Modülü
Proje Başvuru ve Onay Modülü, öğrencilerin bitirme projesi başvurusu yapmasını, proje konularını ve açıklamalarını sisteme eklemesini ve danışmanların bu başvuruları incele- yerek onay veya ret kararı vermesini sağlayan modüldür. Bu modül, istemci tarafında React kütüphanesi kullanılarak geliştirilen dinamik bir web arayüzü, sunucu tarafında ise ASP.NET Core MVC ile yazılmış denetleyiciler ve PostgreSQL üzerinde tanımlanmış proje tabloları ile birlikte çalışmaktadır. React, bileşen tabanlı mimarisi sayesinde başvuru for- munun bölümlere ayrılmasını, gerçek zamanlı doğrulama yapılmasını ve kullanıcıya daha etkileşimli bir deneyim sunulmasını mümkün kılmaktadır. Kullanıcı tarafından girilen ve- riler, HTTP isteği üzerinden ASP.NET Core MVC denetleyicisine iletilmekte, burada iş kuralları uygulanmakta ve geçerlilik kontrolleri yapıldıktan sonra Entity Framework Core aracılığıyla veritabanına kaydedilmektedir. Danışman için ayrı bir başvuru listesi ekranı tasarlanmakta; bu ekranda danışman, kendisine atanan veya kendi öğrencileri tarafından yapılan başvuruları listeleyebilmekte, başvuru detaylarını görüntüleyebilmekte ve kararını sisteme işleyebilmektedir. Böylece daha önce e-posta ve fiziksel formlar üzerinden yürü- tülen dağınık süreç, tek bir merkezi sistem üzerinden izlenebilir ve denetlenebilir hâle gelmektedir.

3.3	Haftalık İlerleme ve Rapor Takip Modülü
Haftalık İlerleme ve Rapor Takip Modülü, öğrencinin projeyi belirli zaman dilimlerine Bölerek her hafta yaptığı çalışmaları sistem üzerinde belgeleyebilmesini ve danışmanın bu ilerlemeyi adım adım izleyebilmesini sağlayan işlevsel bir yapı sunmaktadır. Bu modülde, backend tarafında ASP.NET Core ile geliştirilen RESTful API uç noktaları kullanılmakta; bu uç noktalar üzerinden öğrenci tarafından oluşturulan haftalık rapor kayıtları Postgre- SQL veritabanına kaydedilmektedir. Frontend tarafında ise React ile hazırlanan kullanıcı arayüzü, öğrencinin her hafta için başlık, açıklama, tarih, tamamlama durumu gibi bilgileri girmesini mümkün kılmakta; danışman arayüzünde ise bu veriler liste, tablo veya zaman çizelgesi biçiminde gösterilmektedir. Ek olarak, haftalık ilerlemenin görsel olarak sunula- bilmesi amacıyla Chart.js veya ApexCharts gibi JavaScript tabanlı grafik kütüphaneleri kullanılmakta; bu sayede öğrencinin zaman içindeki performansı çizgi, çubuk veya pasta grafikleri aracılığıyla görselleştirilmektedir. Modül, aynı zamanda danışmanın her hafta için kısa değerlendirme notları ekleyebileceği alanlar da içermekte, böylece sürekli geri bil- dirim döngüsü desteklenmektedir. Bu yapı, hem öğrencinin çalışma disiplinini artırmakta hem de danışmanın proje sürecini daha sağlıklı değerlendirebilmesini sağlamaktadır.
 
3.4	Dosya ve Belge Yönetimi Modülü
Dosya ve Belge Yönetimi Modülü, proje sürecinde üretilen rapor, sunum, doküman ve diğer yardımcı materyallerin sisteme güvenli biçimde yüklenmesini, saklanmasını ve ge- rektiğinde tekrar erişilebilmesini sağlamaktadır. Bu modülde, sunucu tarafında ASP.NET Core’un dosya işleme yetenekleri kullanılarak yüklenen dosyalar belirli bir dizin yapısı altında (örneğin proje kimliği ve kullanıcı kimliği bazlı klasörler) fiziksel olarak depolan- makta; dosya adı, boyutu, türü, yükleme tarihi, yükleyen kullanıcı gibi meta veriler ise PostgreSQL veritabanında ilgili tablolar aracılığıyla saklanmaktadır. Böylece veritabanı dosyanın kendisini değil, dosyaya ilişkin tanımlayıcı bilgileri tutarak hem performansın hem de yönetilebilirliğin artırılmasına katkı sağlamaktadır. Dosya yükleme işlemleri sıra- sında dosya türü ve boyut kontrolü gerçekleştirilmekte; yalnızca belirlenen uzantılara ve sınırların altındaki boyutlara sahip dosyaların yüklenmesine izin verilmektedir. Bu yakla- şım, hem sunucu kaynaklarının verimli kullanılmasını hem de kötü amaçlı dosya yükleme- lerinin önlenmesini amaçlamaktadır. Danışmanlar, öğrencilerin yüklediği dosyalara kendi arayüzlerinden erişebilmekte, dosyaları inceleyebilmekte ve gerektiğinde yeniden indirebil- mektedir. Bu modül, proje belgelerinin dağınık şekilde e-posta veya farklı platformlarda tutulması yerine, tek bir merkezi sistemde düzenli ve yedeklenebilir şekilde saklanmasına olanak tanımaktadır.

3.5	Danışman Geri Bildirim ve Değerlendirme Modülü
Danışman Geri Bildirim ve Değerlendirme Modülü, danışmanların öğrencilerin proje süre- cine ilişkin niteliksel ve niceliksel değerlendirmelerini sistem üzerinden iletebilmesini sağ- layan önemli bir bileşendir. React ile geliştirilen danışman paneli, danışmanın her öğrenci için haftalık raporları, yüklenmiş dosyaları ve genel proje durumunu aynı ekran üzerinden görebilmesini sağlamaktadır. Bu panel üzerinde danışman, her haftaya ait rapor için ayrı geri bildirim notu yazabilmekte, gerektiğinde puan veya durum (örneğin “yeterli”, “eksik”, “revize edilmeli” gibi) belirleyebilmektedir. Yapılan tüm değerlendirmeler Entity Frame- work Core aracılığı ile PostgreSQL veritabanına kaydedilmekte ve ilgili öğrenci hesabıyla ilişkilendirilmektedir. Öğrenci tarafında ise bu geri bildirimler, kendi panelinde haftalık bazda gösterilmekte, böylece öğrenci hangi noktada yeterli, hangi noktalarda eksik kaldı- ğını net bir şekilde görebilmektedir. Bu modül, yüz yüze veya dağınık iletişim kanalları üzerinden verilen geri bildirimlerin kaybolmasını engellemekte ve tüm değerlendirmelerin kayıt altına alınmasını sağlayarak daha objektif bir proje değerlendirme süreci oluşturul- masına katkıda bulunmaktadır.
 
3.6	Bildirim ve E-posta Modülü
Bildirim ve E-posta Modülü, sistem içinde gerçekleşen kritik olayların (proje başvuru- sunun onaylanması veya reddedilmesi, yeni haftalık rapor yüklenmesi, danışman tara- fından geri bildirim girilmesi, dosya yüklenmesi vb.) ilgili kullanıcılara zamanında iletil- mesini amaçlamaktadır. Bu modülde ASP.NET Core Background Services kullanılarak arka planda çalışan görevler tanımlanmakta; bu görevler belirli olaylar tetiklendiğinde devreye girerek SMTP tabanlı bir e-posta sunucusu üzerinden bilgilendirme mesajları göndermektedir. Örneğin, öğrenci yeni bir rapor yüklediğinde danışmana, danışman geri bildirim girdiğinde ise öğrenciye e-posta gönderilmesi sağlanmaktadır. Böylece kullanıcı- ların sisteme sürekli giriş yapmadan da önemli gelişmelerden haberdar olması mümkün hâle gelmektedir. İlerleyen aşamalarda, yalnızca e-posta ile yetinilmeyip sistem içi bildirim (in-app notification) veya mobil bildirim gibi ek mekanizmaların da entegre edilebilmesi için modülün genişletilebilir bir yapıda tasarlanmasına özen gösterilmektedir.

3.7	Sistem Dağıtımı ve Geliştirme Yöntemi
Sistem, Linux tabanlı bir sunucu üzerinde çalıştırılmak üzere yapılandırılmaktadır. Uy- gulamanın sunucu tarafında ASP.NET Core uygulaması Kestrel web sunucusu üzerinde çalışmakta, istemci tarafına gelen HTTP istekleri ise Nginx reverse proxy aracılığıyla Kest- rel’e yönlendirilmektedir. Bu dağıtım modeli, hem performans hem de güvenlik açısından yaygın olarak kullanılan bir yaklaşımdır. Veritabanı olarak PostgreSQL yine aynı sunucu üzerinde veya ayrı bir veritabanı sunucusunda çalıştırılabilmekte; böylece ölçeklenme ve yük dengeleme senaryolarına uyum sağlanabilmektedir. Yazılım geliştirme sürecinde ite- ratif ve artırımlı geliştirme yaklaşımı benimsenmiş; sistemin her bir modülü için planlama, geliştirme, test ve iyileştirme döngüleri tekrar eden aşamalar hâlinde kurgulanmıştır. Bu yöntem, gereksinimlerin zaman içinde daha net hâle gelmesine ve kullanıcı geri bildirim- lerinin erken aşamalarda sisteme entegre edilmesine olanak tanımaktadır. Ayrıca, kaynak kodun sürüm kontrolü için Git kullanılmakta; böylece geliştirmenin farklı aşamalarında yapılan değişiklikler izlenebilmekte, gerektiğinde önceki sürümlere geri dönülebilmekte ve ekip çalışmasına uygun bir yapı elde edilmektedir. Bu bütüncül yaklaşım, APTYS sis- teminin hem teknik açıdan sürdürülebilir hem de uzun vadede genişletilebilir bir altyapı üzerinde inşa edilmesini sağlamaktadır.
 
4	Uygulama Planı
4.1. Proje İş Kırılım Yapısı
Akademik Proje Takip ve Yönetim Sistemi (APTYS) projesinin geliştirme süreci, “Sis- tem Dağıtımı ve Geliştirme Yöntemi” başlığında açıklanan iteratif ve artırımlı geliştirme yaklaşımı doğrultusunda planlanmıştır. Bu yaklaşım kapsamında projenin tüm yaşam döngüsü; gereksinimlerin analiz edilmesi, sistem mimarisinin oluşturulması, modüllerin bağımsız şekilde geliştirilmesi, tüm modüllerin test edilerek entegrasyonunun sağlanması ve son olarak sistemin dağıtılması olmak üzere ardışık fakat gerektiğinde tekrar edilebilir fazlar hâlinde yapılandırılmıştır. Bu yapı, projenin izlenebilirliğini artırmakta ve sürecin yönetimini kolaylaştırmaktadır.
Projenin iş kırılım yapısı (WBS), beş ana faz altında aşağıda sunulmaktadır.

4.1.1	Planlama ve Analiz Fazı
Bu faz, projenin teorik ve teknik altyapısının oluşturulduğu, sistemin kapsamının netleş- tirildiği başlangıç aşamasıdır.
•	Gereksinim Analizi: Öğrenci ve danışman rollerinin sistemde gerçekleştireceği işlemlerin belirlenmesi; işlevsel ve işlevsel olmayan gereksinimlerin sınıflandırılması.
•	Kullanıcı Senaryolarının Oluşturulması: Sistem üzerinde öğrencilerin ve da- nışmanların izleyeceği kullanım adımlarının çıkarılması ve akış diyagramlarının ha- zırlanması.
•	Veritabanı Tasarımı: PostgreSQL üzerinde ER diyagramlarının hazırlanması, iliş- kisel veri modelinin oluşturulması ve tablo yapılarının düzenlenmesi.
•	Mimari Tasarım: Backend tarafında katmanlı ASP.NET Core mimarisinin, fron- tend tarafında ise komponent tabanlı React yapısının tasarlanması; API iletişim protokollerinin belirlenmesi.

4.1.2	Altyapı ve Ortam Kurulumu Fazı
Bu faz, geliştirme faaliyetlerinin sağlıklı biçimde yürütülebilmesi için gerekli temel yazılım ortamının hazırlanmasını kapsamaktadır.
Sürüm Kontrol Sistemi: Git deposunun oluşturulması, proje dallanma strateji- sinin belirlenmesi ve commit/push süreçlerinin standartlaştırılması.
  Geliştirme Ortamı Kurulumu: Visual Studio, Node.js ve PostgreSQL araçlarının yapılandırılması.
 
Entity Framework Core Yapılandırması: Code-First migration altyapısının ha- zırlanması, bağlantı dizgilerinin (connection string) yapılandırılması ve temel mig- ration’ın oluşturulması.
Güvenlik Altyapısının Kurulumu: Kimlik doğrulama işlemleri için ASP.NET Core Identity yapısının projeye entegre edilmesi.

4.1.3	Modüler Geliştirme Fazı
Bu fazda sistem, bağımsız fakat entegre şekilde çalışan modüller hâlinde geliştirilmiştir. Her modül için analiz, tasarım, geliştirme ve test adımları iteratif olarak yürütülmüştür.
Kullanıcı Yönetimi ve Kimlik Doğrulama Modülü: Öğrenci ve danışman kullanıcılarının kayıt ve giriş işlemlerinin geliştirilmesi; parola hash algoritmalarının uygulanması; rol bazlı yetkilendirme sisteminin kurulması.
Proje Başvuru ve Onay Modülü: Öğrencilerin proje başvurusu yapabileceği dinamik formların oluşturulması; danışmanların başvuruları listeleyip onaylayabil- diği panelin geliştirilmesi; başvuru durumlarının güncellenmesi için gerekli API’lerin yazılması.
Haftalık İlerleme ve Rapor Takip Modülü: Öğrencilerin haftalık çalışma rapor- larını sisteme ekleyebileceği yapıların geliştirilmesi; danışmanın bu raporları görün- tüleyebilmesi için kullanıcı arayüzünün oluşturulması; ilerleme durumu grafiklerinin React arayüzüne entegre edilmesi.
Dosya ve Belge Yönetimi Modülü: Proje dosyalarının güvenli şekilde yüklen- mesini ve indirilebilmesini sağlayan mekanizmaların geliştirilmesi; fiziksel dosya de- polama yapısının oluşturulması; meta veri kayıtlarının veritabanına işlenmesi.
Danışman Geri Bildirim ve Değerlendirme Modülü: Danışmanın raporlara yorum ve değerlendirme ekleyebileceği panelin oluşturulması; geri bildirimlerin öğ- renci arayüzüne düzenli şekilde aktarılması.
Bildirim ve E-posta Modülü: Sistem içi olaylara (başvuru durumu değişimi, rapor yükleme, geri bildirim eklenmesi vb.) bağlı olarak otomatik e-posta gönderil- mesini sağlayan background servis yapısının geliştirilmesi.

4.1.4	Test ve Entegrasyon Fazı
Bu fazda modüllerin doğruluğu, güvenliği ve bütünlüğü sınanmıştır.
Fonksiyonel Testler: Her modülün beklenen davranışı sergileyip sergilemediğinin kontrol edilmesi.
 
Bütünleşik Testler: Modüller arası veri akışının tutarlılığının doğrulanması; API–frontend entegrasyonunun test edilmesi.
Güvenlik Testleri: Yetkisiz erişimlerin engellenmesi, rol bazlı kontrollerin doğru- luğu ve dosya yükleme güvenliği testlerinin yapılması.

4.1.5	Dağıtım (Deployment) Fazı
Projenin tamamlanmasının ardından sistemin kullanıcı erişimine açıldığı son aşamadır.

Sunucu Yapılandırması: Linux tabanlı sunucunun kurulması ve proje için gerekli servislerin hazırlanması.
Web Sunucusu Konfigürasyonu: ASP.NET Core uygulamasının Kestrel üzerinde yayınlanması; Nginx Reverse Proxy yapılandırmasının gerçekleştirilmesi.
Canlı Ortama Aktarım: Frontend ve backend uygulamalarının sunucuya dağıtıl- ması, final kontrollerinin yapılması ve sistemin erişime açılması.
Sonuç olarak, bu iş kırılım yapısı, projenin tüm geliştirme süreçlerinin sistematik bi- çimde ele alınmasını sağlamış; modüler ve yapılandırılmış ilerleme modeli ile hem ge- liştirme verimliliği artırılmış hem de proje yönetimi daha şeffaf ve izlenebilir bir hâle getirilmiştir.

4.2 Proje Zaman Planı

Şekil 1’de APTYS bitirme projesinin geliştirme sürecine ait Gantt şeması gösterilmektedir. Şema, proje planlaması, modül geliştirme, test ve dağıtım aşamalarının zamanlamasını ve görevler arası ilişkileri görselleştirmektedir.
Proje dört ana fazdan oluşmaktadır:
1.	Planlama ve Analiz (15-25 Ocak 2026): Gereksinim analizi, kullanıcı senaryoları, veritabanı ve mimari tasarım çalışmaları bu aşamada tamamlanmıştır.
2.	Altyapı ve Ortam (1-10 Şubat 2026): Sürüm kontrol sistemi, geliştirme ortamı kurulumu, EF Core yapılandırması ve güvenlik altyapısı sağlanmıştır.
3.	Modüler Geliştirme (11 Şubat – 30 Nisan 2026): Projede yer alan tüm modüller (Kullanıcı Yönetimi, Proje Başvuru, İlerleme & Rapor, Dosya Yönetimi, Geri Bildirim, Bildirim & E-posta) art arda geliştirilmiş, bazı modüller paralel olarak ilerlemiştir.
4.	Test ve Entegrasyon ile Dağıtım (1 Mayıs – 30 Mayıs 2026): Fonksiyonel, bütünleşik ve güvenlik testleri tamamlanmış, sunucu ve web sunucusu yapılandırması gerçekleştirilmiş ve proje canlı ortama aktarılmıştır.
Görevler arası bağımlılıklar şemada açıkça görülmektedir; örneğin veritabanı tasarımı tamamlanmadan mimari tasarım başlatılamamış, modüller tamamlanmadan test aşamasına geçilememiştir. Gantt şeması, projenin planlı ilerlemesini, kritik görevlerin zamanlamasını ve kaynak kullanımını görselleştirerek proje yönetimi sürecine rehberlik etmektedir.

 
Şekil 1 Proje Geliştirme Süreci Gantt Şeması 
Kaynaklar
[1]	Ololade Babatunde, Tomisin Ayodabo, and Raqibul Raqibul. Improving assignment submission in higher education through a git-enabled system: An iterative case study. arXiv preprint arXiv:2510.06363, 2025.
[2]	Oluwatosin Samuel Falebita. Secure web-based student information management sys- tem. arXiv preprint arXiv:2211.00072, 2022.
[3]	PostgreSQL Global Development Group. PostgreSQL Official Documentation. Postg- reSQL, 2023.
[4]	Inc. Meta Platforms. React: Official Documentation. Meta, 2023.

[5]	Microsoft. ASP.NET Core Documentation. Microsoft Corporation, 2023.

[6]	Microsoft. Entity Framework Core Documentation. Microsoft, 2023.

[7]	Uchenna Chikwendu Ugboaja. Web-based student project management system: A tetfund institution-based research report. In International Journal of Current Science Research and Review, 2021.
