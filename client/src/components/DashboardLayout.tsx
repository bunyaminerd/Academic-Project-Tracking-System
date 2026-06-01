import { useCallback, useContext, useEffect, useRef, useState } from 'react';
import { Link, useNavigate, Outlet, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { basvuruApi, BasvuruDurumu } from '../services/basvuruApi';
import BildirimDropdown from './BildirimDropdown';
import Icon from './Icon';
import { sistemAyarApi } from '../services/sistemAyarApi';
import { mesajApi } from '../services/mesajApi';
import { sistemDuyuruApi } from '../services/sistemDuyuruApi';

const adminLinks = [
  { to: '/dashboard', label: 'Ana Sayfa', icon: 'home', badgeKey: '' },
  { to: '/dashboard/admin/ogrenciler', label: 'Toplu Öğrenci Ekle', icon: 'users', badgeKey: '' },
  { to: '/dashboard/admin/danismanlar', label: 'Danışman Kontenjanları', icon: 'clipboard', badgeKey: '' },
  { to: '/dashboard/admin/duyurular', label: 'Sistem Duyuruları', icon: 'bell', badgeKey: '' },
  { to: '/dashboard/ayarlar', label: 'Sistem Ayarları', icon: 'settings', badgeKey: '' }
];

const advisorLinks = [
  { to: '/dashboard', label: 'Ana Sayfa', icon: 'home', badgeKey: '' },
  { to: '/dashboard/havuzum', label: 'Konu Havuzum', icon: 'clipboard', badgeKey: '' },
  { to: '/dashboard/gelen-basvurular', label: 'Gelen Başvurular', icon: 'inbox', badgeKey: '' },
  { to: '/dashboard/ogrencilerim', label: 'Öğrencilerim', icon: 'users', badgeKey: '' },
  { to: '/dashboard/mesajlar', label: 'Mesajlar', icon: 'message', badgeKey: 'mesaj' },
  { to: '/dashboard/duyurular', label: 'Duyurular', icon: 'bell', badgeKey: 'duyuru' },
];

const studentLinksBasvuru = [
  { to: '/dashboard', label: 'Ana Sayfa', icon: 'home', badgeKey: '' },
  { to: '/dashboard/basvurularim', label: 'Başvurularım', icon: 'list', badgeKey: '' },
];

const studentLinksTercihAktif = [
  { to: '/dashboard', label: 'Ana Sayfa', icon: 'home', badgeKey: '' },
  { to: '/dashboard/tercih-yap', label: 'Danışman/Konu Seçimi', icon: 'plus', badgeKey: '' },
  { to: '/dashboard/basvurularim', label: 'Başvurularım', icon: 'list', badgeKey: '' },
];

const studentLinksOnaylandi = [
  { to: '/dashboard', label: 'Ana Sayfa', icon: 'home', badgeKey: '' },
  { to: '/dashboard/proje-gantt', label: 'Proje Zaman Planı', icon: 'chart', badgeKey: '' },
  { to: '/dashboard/raporlarim', label: 'Haftalık Raporlarım', icon: 'clipboard', badgeKey: '' },
  { to: '/dashboard/dosyalarim', label: 'Proje Dosyalarım', icon: 'folder', badgeKey: '' },
  { to: '/dashboard/mesajlar', label: 'Mesajlar', icon: 'message', badgeKey: 'mesaj' },
  { to: '/dashboard/duyurular', label: 'Duyurular', icon: 'bell', badgeKey: 'duyuru' },
];

const DashboardLayout = () => {
  const auth = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const isAdvisor = auth?.user?.role === 'Advisor';
  const isStudent = auth?.user?.role === 'Student';
  const isAdmin = auth?.user?.role === 'Admin';

  const [onayliProjesi, setOnayliProjesi] = useState<boolean | null>(null);
  const [tercihSureciAktif, setTercihSureciAktif] = useState<boolean>(false);
  const [okunmamisMesaj, setOkunmamisMesaj] = useState(0);
  const [okunmamisDuyuru, setOkunmamisDuyuru] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const mesajIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Tercih dönemi ayarını çek — polling + visibility ile her zaman güncel kalır
  const fetchTercihAyari = useCallback(() => {
    sistemAyarApi.getir('TercihSureciAktifMi')
      .then(res => setTercihSureciAktif(res.data.deger === 'true'))
      .catch(() => setTercihSureciAktif(false));
  }, []);

  // Okunmamış mesaj ve duyuru sayısını çek
  const fetchBadgeler = useCallback(() => {
    if (isAdmin) return;
    const rol = isAdvisor ? 'Advisor' : 'Student';
    mesajApi.okunmamisSayisi()
      .then(res => setOkunmamisMesaj(res.data.sayi))
      .catch(() => {});
    // Duyuru: son görülen duyuru sayısını localStorage ile karşılaştır
    sistemDuyuruApi.getAktifler()
      .then(res => {
        const aktifIds = res.data.map(d => d.id).filter(Boolean) as number[];
        const gorulmusStr = localStorage.getItem(`duyuru_gorulmus_${rol}`);
        const gorulmus: number[] = gorulmusStr ? JSON.parse(gorulmusStr) : [];
        const yeniSayi = aktifIds.filter(id => !gorulmus.includes(id)).length;
        setOkunmamisDuyuru(yeniSayi);
      })
      .catch(() => {});
  }, [isAdmin, isAdvisor]);

  useEffect(() => {
    fetchTercihAyari();
    intervalRef.current = setInterval(fetchTercihAyari, 30000);
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        fetchTercihAyari();
        fetchBadgeler();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [fetchTercihAyari, fetchBadgeler]);

  // Badge polling — her 30 sn
  useEffect(() => {
    fetchBadgeler();
    mesajIntervalRef.current = setInterval(fetchBadgeler, 30000);
    return () => { if (mesajIntervalRef.current) clearInterval(mesajIntervalRef.current); };
  }, [fetchBadgeler]);

  // Mesajlar sayfasına gidince sayacı sıfırla
  useEffect(() => {
    if (location.pathname === '/dashboard/mesajlar') {
      setOkunmamisMesaj(0);
    }
    if (location.pathname === '/dashboard/duyurular') {
      // Görülen duyuruları kaydet
      sistemDuyuruApi.getAktifler().then(res => {
        const ids = res.data.map(d => d.id).filter(Boolean) as number[];
        const rol = isAdvisor ? 'Advisor' : 'Student';
        const gorulmusStr = localStorage.getItem(`duyuru_gorulmus_${rol}`);
        const gorulmus: number[] = gorulmusStr ? JSON.parse(gorulmusStr) : [];
        const yeni = [...new Set([...gorulmus, ...ids])];
        localStorage.setItem(`duyuru_gorulmus_${rol}`, JSON.stringify(yeni));
        setOkunmamisDuyuru(0);
      }).catch(() => {});
    }
  }, [location.pathname, isAdvisor]);

  // Öğrencinin onaylı başvurusu var mı?
  useEffect(() => {
    if (!isStudent) return;
    basvuruApi.beniminkileriGetir()
      .then(res => {
        const onaylandi = res.data.some((b: { durum: number }) => b.durum === BasvuruDurumu.Onaylandi);
        setOnayliProjesi(onaylandi);
      })
      .catch(() => setOnayliProjesi(false));
  }, [isStudent]);

  const getLinks = () => {
    if (isAdmin) return adminLinks;
    if (isAdvisor) return advisorLinks;
    if (isStudent) {
      if (onayliProjesi === null) return [{ to: '/dashboard', label: 'Ana Sayfa', icon: 'home', badgeKey: '' }];
      if (onayliProjesi) return studentLinksOnaylandi;
      return tercihSureciAktif ? studentLinksTercihAktif : studentLinksBasvuru;
    }
    return [{ to: '/dashboard', label: 'Ana Sayfa', icon: 'home', badgeKey: '' }];
  };

  const links = getLinks();

  const handleLogout = () => {
    auth?.logout();
    navigate('/login');
  };

  const getBadge = (badgeKey: string) => {
    if (badgeKey === 'mesaj' && okunmamisMesaj > 0) return okunmamisMesaj;
    if (badgeKey === 'duyuru' && okunmamisDuyuru > 0) return okunmamisDuyuru;
    return 0;
  };

  return (
    <div className="dashboard-layout">
      <header className="dashboard-header">
        <div className="dashboard-header-inner">
          <Link to="/dashboard" className="dashboard-brand">
            <img src="/ksbu.jpg" alt="KSBÜ" className="dashboard-brand-logo" />
            <div className="dashboard-brand-text">
              <span className="aptys-brand-icon">APTYS</span>
              <span className="aptys-brand-subtitle-sm">Akademik Proje Takip Sistemi</span>
            </div>
          </Link>
          <nav className="dashboard-nav">
            <BildirimDropdown />
            <span className="dashboard-user">
              {auth?.user?.fullName || auth?.user?.email}
              <span className="dashboard-user-role">
                {isAdmin ? 'Admin' : (isAdvisor ? 'Danışman' : 'Öğrenci')}
              </span>
            </span>
            <button onClick={handleLogout} className="aptys-btn aptys-btn-ghost aptys-btn-sm">
              Çıkış Yap
            </button>
          </nav>
        </div>
      </header>

      <div className="dashboard-body">
        <aside className="dashboard-sidebar">
          <nav className="sidebar-nav">
            {links.map((link) => {
              const badge = getBadge(link.badgeKey);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`sidebar-link ${location.pathname === link.to ? 'sidebar-link--active' : ''}`}
                >
                  <Icon name={link.icon} />
                  <span>{link.label}</span>
                  {badge > 0 && (
                    <span className="sidebar-badge">{badge > 9 ? '9+' : badge}</span>
                  )}
                </Link>
              );
            })}
          </nav>
          <div className="sidebar-footer">
            <img src="/ksbu.jpg" alt="KSBÜ Logo" className="sidebar-logo" />
            <p className="sidebar-footer-text">
              Kütahya Sağlık Bilimleri<br />Üniversitesi
            </p>
          </div>
        </aside>

        <main className="dashboard-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
