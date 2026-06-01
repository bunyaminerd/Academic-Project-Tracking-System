import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { AuthProvider, AuthContext } from './context/AuthContext';
import AuthLayout from './components/AuthLayout';
import DashboardLayout from './components/DashboardLayout';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProtectedRoute from './components/ProtectedRoute';
import Icon from './components/Icon';
import BasvuruOlusturPage from './pages/ogrenci/BasvuruOlusturPage';
import BasvurularimPage from './pages/ogrenci/BasvurularimPage';
import BasvuruListesiPage from './pages/danisman/BasvuruListesiPage';
import RaporlarPage from './pages/ogrenci/RaporlarPage';
import OgrencilerPage from './pages/danisman/OgrencilerPage';
import OgrenciRaporlariPage from './pages/danisman/OgrenciRaporlariPage';
import ProjeGanttPage from './pages/ogrenci/ProjeGanttPage';
import OgrenciGanttPage from './pages/danisman/OgrenciGanttPage';
import OgrenciNotlariPage from './pages/danisman/OgrenciNotlariPage';
import DosyalarPage from './pages/ogrenci/DosyalarPage';
import OgrenciDosyalariPage from './pages/danisman/OgrenciDosyalariPage';
import DuyurularPage from './pages/DuyurularPage';
import MesajlarPage from './pages/MesajlarPage';
import AdminAyarlarPage from './pages/admin/AdminAyarlarPage';
import AdminDanismanlarPage from './pages/admin/AdminDanismanlarPage';
import AdminOgrencilerPage from './pages/admin/AdminOgrencilerPage';
import AdminDuyurularPage from './pages/admin/AdminDuyurularPage';
import DanismanKonulariPage from './pages/danisman/DanismanKonulariPage';
import TercihYapPage from './pages/ogrenci/TercihYapPage';
import ProjeNotDefteri from './components/ProjeNotDefteri';
import { useContext, useEffect, useState } from 'react';
import { BasvuruDurumu, basvuruApi } from './services/basvuruApi';
import { raporApi, onayliOgrencilerApi, type RaporYanitDto, type OnayliOgrenciDto } from './services/raporApi';
import { sistemDuyuruApi, type SistemDuyuruDto } from './services/sistemDuyuruApi';
import { ganttApi } from './services/ganttApi';
import { geriBildirimApi, type GeriBildirimYanitDto, durumRengi } from './services/geriBildirimApi';

interface DashboardActivity {
  id: string;
  baslik: string;
  aciklama: string;
  tarih: string;
}

function DashboardHome() {
  const auth = useContext(AuthContext);
  const isAdvisor = auth?.user?.role === 'Advisor';
  const isStudent = auth?.user?.role === 'Student';
  const [onayliProjesi, setOnayliProjesi] = useState<boolean | null>(null);
  const [widgetYukleniyor, setWidgetYukleniyor] = useState(true);
  const [widgetHata, setWidgetHata] = useState('');
  const [sistemDuyurulari, setSistemDuyurulari] = useState<SistemDuyuruDto[]>([]);

  const [ogrenciToplamGorev, setOgrenciToplamGorev] = useState(0);
  const [ogrenciTamamlananGorev, setOgrenciTamamlananGorev] = useState(0);
  const [ogrenciSiradakiHafta, setOgrenciSiradakiHafta] = useState<number | null>(null);
  const [ogrenciSonGeriBildirimler, setOgrenciSonGeriBildirimler] = useState<GeriBildirimYanitDto[]>([]);

  const [danismanToplamOgrenci, setDanismanToplamOgrenci] = useState(0);
  const [danismanBekleyenBasvuru, setDanismanBekleyenBasvuru] = useState(0);
  const [danismanBuHaftaRaporlayan, setDanismanBuHaftaRaporlayan] = useState(0);
  const [danismanRaporGirmeyenler, setDanismanRaporGirmeyenler] = useState<OnayliOgrenciDto[]>([]);
  const [danismanAktivite, setDanismanAktivite] = useState<DashboardActivity[]>([]);

  useEffect(() => {
    let aktif = true;
    const yukle = async () => {
      setWidgetYukleniyor(true);
      setWidgetHata('');
      try {
        sistemDuyuruApi.getAktifler().then(res => {
          if (aktif) setSistemDuyurulari(res.data);
        }).catch(() => {});

        if (isStudent) {
          const [basvuruRes, raporRes, gorevRes] = await Promise.all([
            basvuruApi.beniminkileriGetir(),
            raporApi.beniminkileriGetir(),
            ganttApi.getGorevler(),
          ]);
          if (!aktif) return;

          const onayli = basvuruRes.data.some((b: { durum: number }) => b.durum === BasvuruDurumu.Onaylandi);
          setOnayliProjesi(onayli);

          const toplamGorev = gorevRes.data.length;
          const tamamlananGorev = gorevRes.data.filter(g => g.durum === 2).length;
          setOgrenciToplamGorev(toplamGorev);
          setOgrenciTamamlananGorev(tamamlananGorev);

          const raporlar = [...raporRes.data].sort((a, b) => a.haftaNo - b.haftaNo);
          const mevcutHaftalar = new Set(raporlar.map(r => r.haftaNo));
          let siradaki: number | null = null;
          for (let i = 1; i <= 16; i += 1) {
            if (!mevcutHaftalar.has(i)) {
              siradaki = i;
              break;
            }
          }
          setOgrenciSiradakiHafta(siradaki);

          const gbSonuclari = await Promise.allSettled(
            raporlar.map(r =>
              geriBildirimApi.raporaBildirimGetir(r.id)
                .then(res => res.data)
            )
          );
          if (!aktif) return;
          const geriBildirimler = gbSonuclari
            .filter((s): s is PromiseFulfilledResult<GeriBildirimYanitDto> => s.status === 'fulfilled')
            .map(s => s.value)
            .sort((a, b) => {
              const at = new Date(a.guncellemeTarihi ?? a.olusturulmaTarihi).getTime();
              const bt = new Date(b.guncellemeTarihi ?? b.olusturulmaTarihi).getTime();
              return bt - at;
            })
            .slice(0, 2);
          setOgrenciSonGeriBildirimler(geriBildirimler);

          return;
        }

        if (isAdvisor) {
          const [ogrenciRes, basvuruRes] = await Promise.all([
            onayliOgrencilerApi.getir(),
            basvuruApi.gelenBasvurulariGetir(),
          ]);
          if (!aktif) return;

          const ogrenciler = ogrenciRes.data;
          setDanismanToplamOgrenci(ogrenciler.length);
          setDanismanBekleyenBasvuru(
            basvuruRes.data.filter((b: { durum: number }) => b.durum === BasvuruDurumu.Beklemede).length
          );

          const raporListeleri = await Promise.all(
            ogrenciler.map(async o => {
              try {
                const res = await raporApi.ogrenciRaporlariniGetir(o.ogrenciId);
                return { ogrenci: o, raporlar: res.data };
              } catch {
                return { ogrenci: o, raporlar: [] as RaporYanitDto[] };
              }
            })
          );
          if (!aktif) return;

          const now = new Date();
          const weekStart = new Date(now);
          weekStart.setHours(0, 0, 0, 0);
          weekStart.setDate(now.getDate() - ((now.getDay() + 6) % 7));

          const weekEnd = new Date(weekStart);
          weekEnd.setDate(weekStart.getDate() + 7);

          const raporlayanlar = raporListeleri.filter(({ raporlar }) =>
            raporlar.some(r => {
              const d = new Date(r.raporTarihi);
              return d >= weekStart && d < weekEnd;
            })
          );
          setDanismanBuHaftaRaporlayan(raporlayanlar.length);

          const girmeyenler = raporListeleri
            .filter(({ raporlar }) =>
              !raporlar.some(r => {
                const d = new Date(r.raporTarihi);
                return d >= weekStart && d < weekEnd;
              })
            )
            .map(x => x.ogrenci);
          setDanismanRaporGirmeyenler(girmeyenler);

          const aktiviteler: DashboardActivity[] = [];
          raporListeleri.forEach(({ ogrenci, raporlar }) => {
            const sonRapor = [...raporlar].sort(
              (a, b) => new Date(b.raporTarihi).getTime() - new Date(a.raporTarihi).getTime()
            )[0];
            if (sonRapor) {
              aktiviteler.push({
                id: `rapor-${ogrenci.ogrenciId}-${sonRapor.id}`,
                baslik: `${ogrenci.adSoyad} rapor ekledi`,
                aciklama: `${sonRapor.haftaNo}. hafta: ${sonRapor.baslik}`,
                tarih: sonRapor.raporTarihi,
              });
            }
          });
          basvuruRes.data.slice(0, 6).forEach((b: { id: number; ogrenciAdi: string; projeAdi: string; olusturulmaTarihi: string; durum: number }) => {
            if (b.durum === BasvuruDurumu.Beklemede) {
              aktiviteler.push({
                id: `basvuru-${b.id}`,
                baslik: `${b.ogrenciAdi} başvuru gönderdi`,
                aciklama: b.projeAdi,
                tarih: b.olusturulmaTarihi,
              });
            }
          });
          aktiviteler.sort((a, b) => new Date(b.tarih).getTime() - new Date(a.tarih).getTime());
          setDanismanAktivite(aktiviteler.slice(0, 8));

        }
      } catch {
        if (aktif) setWidgetHata('Dashboard verileri yüklenirken bir hata oluştu.');
      } finally {
        if (aktif) setWidgetYukleniyor(false);
      }
    };

    yukle();
    return () => { aktif = false; };
  }, [isStudent, isAdvisor]);

  const ogrenciIlerlemeYuzde = ogrenciToplamGorev > 0
    ? Math.round((ogrenciTamamlananGorev / ogrenciToplamGorev) * 100)
    : 0;

  return (
    <div className="page-container dashboard-home-container">
      <div className="page-header">
        <h1>Hoş Geldiniz, {auth?.user?.fullName?.split(' ')[0] || 'Kullanıcı'}</h1>
        <p className="page-subtitle">
          APTYS — Akademik Proje Takip ve Yönetim Sistemine hoş geldiniz.
        </p>
      </div>

      <div className="dashboard-cards">
        <div className="aptys-card dashboard-info-card">
          <h3>Hesap Bilgileri</h3>
          <div className="info-rows">
            <div className="info-row">
              <span className="info-label">Ad Soyad</span>
              <span className="info-value">{auth?.user?.fullName || '—'}</span>
            </div>
            <div className="info-row">
              <span className="info-label">E-posta</span>
              <span className="info-value">{auth?.user?.email || '—'}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Rol</span>
              <span className="info-value">
                <span className={`status-badge ${isAdvisor ? 'badge--advisor' : 'badge--student'}`}>
                  {isAdvisor ? 'Danışman' : 'Öğrenci'}
                </span>
              </span>
            </div>
          </div>
        </div>

        <div className="aptys-card dashboard-quicklinks-card">
          <h3>Hızlı Erişim</h3>
          {isAdvisor ? (
            <div className="quicklinks">
              <Link to="/dashboard/gelen-basvurular" className="quicklink-item">
                <span className="quicklink-icon"><Icon name="inbox" /></span>
                <div>
                  <strong>Gelen Başvurular</strong>
                  <p>Öğrenci başvurularını inceleyin</p>
                </div>
              </Link>
              <Link to="/dashboard/ogrencilerim" className="quicklink-item">
                <span className="quicklink-icon"><Icon name="users" /></span>
                <div>
                  <strong>Öğrencilerim</strong>
                  <p>Haftalık raporları takip edin</p>
                </div>
              </Link>
            </div>
          ) : onayliProjesi ? (
            <div className="quicklinks">
              <Link to="/dashboard/proje-gantt" className="quicklink-item">
                <span className="quicklink-icon"><Icon name="chart" /></span>
                <div>
                  <strong>Proje Zaman Planı</strong>
                  <p>Gantt chart ile ilerlemeyi görselleştir</p>
                </div>
              </Link>
              <Link to="/dashboard/raporlarim" className="quicklink-item">
                <span className="quicklink-icon"><Icon name="clipboard" /></span>
                <div>
                  <strong>Haftalık Raporlarım</strong>
                  <p>Haftalık ilerlemeyi kaydet ve takip et</p>
                </div>
              </Link>
              <Link to="/dashboard/dosyalarim" className="quicklink-item">
                <span className="quicklink-icon"><Icon name="folder" /></span>
                <div>
                  <strong>Proje Dosyalarım</strong>
                  <p>Belge ve dosyaları yönet</p>
                </div>
              </Link>
            </div>
          ) : (
            <div className="quicklinks">
              <Link to="/dashboard/basvuru-olustur" className="quicklink-item">
                <span className="quicklink-icon"><Icon name="edit" /></span>
                <div>
                  <strong>Proje Başvurusu</strong>
                  <p>Yeni başvuru oluşturun</p>
                </div>
              </Link>
              <Link to="/dashboard/basvurularim" className="quicklink-item">
                <span className="quicklink-icon"><Icon name="list" /></span>
                <div>
                  <strong>Başvurularım</strong>
                  <p>Başvuru durumlarını takip edin</p>
                </div>
              </Link>
            </div>
          )}
        </div>

        {isStudent && (
          <div style={{ height: '100%' }}>
            <ProjeNotDefteri ogrenciId={auth?.user?.sub || ''} />
          </div>
        )}
      </div>

      {widgetHata && <div className="alert alert--error" style={{ marginTop: '1rem' }}>{widgetHata}</div>}

      {widgetYukleniyor ? (
        <div className="loading-state" style={{ marginTop: '1rem' }}>
          <div className="loading-spinner" />
          <p>Dashboard verileri yükleniyor…</p>
        </div>
      ) : (
        <div className="dashboard-rich-grid">
          {sistemDuyurulari.length > 0 && (
            <div className="aptys-card" style={{ gridColumn: '1 / -1', borderLeft: '4px solid #1a56a0', background: 'linear-gradient(135deg, #ebf8ff 0%, #dbeafe 100%)', boxShadow: '0 2px 12px rgba(26,86,160,0.08)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <img src="/ksbu.jpg" alt="KSBÜ" style={{ width: '36px', height: '36px', objectFit: 'contain', borderRadius: '6px', flexShrink: 0 }} />
                <div>
                  <h3 style={{ margin: 0, color: '#1a56a0', fontSize: '0.95rem', fontWeight: 700 }}>
                    Kütahya Sağlık Bilimleri Üniversitesi Duyurusu
                  </h3>
                  <span style={{ fontSize: '0.75rem', color: '#4a7fc1' }}>Akademik Proje Takip Sistemi (APTYS)</span>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {sistemDuyurulari.map(d => (
                  <div key={d.id} style={{ borderTop: '1px solid rgba(26,86,160,0.12)', paddingTop: '0.75rem' }}>
                    <strong style={{ display: 'block', color: '#1a365d', fontSize: '0.95rem' }}>{d.baslik}</strong>
                    <p style={{ margin: '0.3rem 0 0.2rem', color: '#2d4a7a' }}>{d.mesaj}</p>
                    <small style={{ color: '#6b8fba', fontSize: '0.75rem' }}>
                      📅 {new Date(d.olusturulmaTarihi!).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </small>
                  </div>
                ))}
              </div>
            </div>
          )}

          {isStudent && onayliProjesi && (
            <>
              <div className="aptys-card dashboard-stat-card">
                <span className="dashboard-stat-label">Proje İlerleme Durumu</span>
                <div className="dashboard-donut-wrap">
                  <ResponsiveContainer width="100%" height={180}>
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Tamamlanan', value: ogrenciTamamlananGorev },
                          { name: 'Kalan', value: Math.max(ogrenciToplamGorev - ogrenciTamamlananGorev, 0) },
                        ]}
                        innerRadius={55}
                        outerRadius={75}
                        paddingAngle={2}
                        dataKey="value"
                        stroke="none"
                      >
                        <Cell fill="#2f855a" />
                        <Cell fill="#e2e8f0" />
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="dashboard-donut-center">
                    <strong>{ogrenciIlerlemeYuzde}%</strong>
                    <span>{ogrenciTamamlananGorev}/{ogrenciToplamGorev}</span>
                  </div>
                </div>
              </div>

              <div className="aptys-card dashboard-stat-card">
                <span className="dashboard-stat-label">Sıradaki Görev</span>
                <h3 className="dashboard-highlight-title">
                  {ogrenciSiradakiHafta ? `${ogrenciSiradakiHafta}. hafta raporu` : 'Tüm haftalar tamamlandı'}
                </h3>
                <p className="dashboard-muted-text">
                  {ogrenciSiradakiHafta
                    ? 'Bu haftanın raporunu tamamlayarak düzenli ilerleme sağlayabilirsiniz.'
                    : 'Rapor planınız tamamlandı. Güncellemeleri sürdürün.'}
                </p>
                <Link to="/dashboard/raporlarim" className="dashboard-inline-link">Raporlarım sayfasına git →</Link>
              </div>

              <div className="aptys-card dashboard-feedback-card">
                <span className="dashboard-stat-label">Son Geri Bildirimler</span>
                {ogrenciSonGeriBildirimler.length === 0 ? (
                  <p className="dashboard-muted-text">Henüz danışman geri bildirimi bulunmuyor.</p>
                ) : (
                  <div className="dashboard-feedback-list">
                    {ogrenciSonGeriBildirimler.map(gb => (
                      <div key={gb.id} className="dashboard-feedback-item">
                        <div className="dashboard-feedback-head">
                          <span className={`gb-durum-rozeti ${durumRengi(gb.durum)}`}>{gb.durumMetni}</span>
                          <span className="dashboard-feedback-date">
                            {new Date(gb.guncellemeTarihi ?? gb.olusturulmaTarihi).toLocaleDateString('tr-TR')}
                          </span>
                        </div>
                        <p>{gb.not || 'Not girilmedi.'}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          {isAdvisor && (
            <>
              <div className="aptys-card dashboard-stat-row">
                <div className="dashboard-mini-stat">
                  <span>Toplam Öğrenci</span>
                  <strong>{danismanToplamOgrenci}</strong>
                </div>
                <div className="dashboard-mini-stat">
                  <span>Bekleyen Başvuru</span>
                  <strong>{danismanBekleyenBasvuru}</strong>
                </div>
                <div className="dashboard-mini-stat">
                  <span>Bu Hafta Raporlayan</span>
                  <strong>{danismanBuHaftaRaporlayan}</strong>
                </div>
                <div className="dashboard-mini-stat">
                  <span>Rapor Girmeyen</span>
                  <strong>{danismanRaporGirmeyenler.length}</strong>
                </div>
              </div>

              <div className="aptys-card dashboard-warning-card">
                <span className="dashboard-stat-label">Dikkat Gerektirenler</span>
                {danismanRaporGirmeyenler.length === 0 ? (
                  <p className="dashboard-muted-text">Bu hafta tüm öğrenciler en az bir rapor ekledi.</p>
                ) : (
                  <ul className="dashboard-warning-list">
                    {danismanRaporGirmeyenler.slice(0, 5).map(o => (
                      <li key={o.ogrenciId}>{o.adSoyad} bu hafta rapor girmedi.</li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="aptys-card dashboard-timeline-card">
                <span className="dashboard-stat-label">Aktivite Akışı</span>
                {danismanAktivite.length === 0 ? (
                  <p className="dashboard-muted-text">Henüz aktivite bulunmuyor.</p>
                ) : (
                  <div className="dashboard-timeline-list">
                    {danismanAktivite.map(item => (
                      <div key={item.id} className="dashboard-timeline-item">
                        <div className="dashboard-timeline-dot" />
                        <div>
                          <strong>{item.baslik}</strong>
                          <p>{item.aciklama}</p>
                          <span>{new Date(item.tarih).toLocaleString('tr-TR')}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route element={<DashboardLayout />}>
              <Route path="/dashboard" element={<DashboardHome />} />
              <Route path="/dashboard/basvuru-olustur" element={<BasvuruOlusturPage />} />
              <Route path="/dashboard/basvurularim" element={<BasvurularimPage />} />
              <Route path="/dashboard/gelen-basvurular" element={<BasvuruListesiPage />} />
              <Route path="/dashboard/raporlarim" element={<RaporlarPage />} />
              <Route path="/dashboard/ogrencilerim" element={<OgrencilerPage />} />
              <Route path="/dashboard/ogrenci/:ogrenciId/raporlar" element={<OgrenciRaporlariPage />} />
              <Route path="/dashboard/proje-gantt" element={<ProjeGanttPage />} />
              <Route path="/dashboard/ogrenci/:ogrenciId/gantt" element={<OgrenciGanttPage />} />
              <Route path="/dashboard/ogrenci/:ogrenciId/notlar" element={<OgrenciNotlariPage />} />
              <Route path="/dashboard/dosyalarim" element={<DosyalarPage />} />
              <Route path="/dashboard/ogrenci/:ogrenciId/dosyalar" element={<OgrenciDosyalariPage />} />
              <Route path="/dashboard/mesajlar" element={<MesajlarPage />} />
              <Route path="/dashboard/duyurular" element={<DuyurularPage />} />
              <Route path="/dashboard/ayarlar" element={<AdminAyarlarPage />} />
              <Route path="/dashboard/admin/danismanlar" element={<AdminDanismanlarPage />} />
              <Route path="/dashboard/admin/ogrenciler" element={<AdminOgrencilerPage />} />
              <Route path="/dashboard/admin/duyurular" element={<AdminDuyurularPage />} />
              <Route path="/dashboard/havuzum" element={<DanismanKonulariPage />} />
              <Route path="/dashboard/tercih-yap" element={<TercihYapPage />} />
            </Route>
          </Route>

          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
