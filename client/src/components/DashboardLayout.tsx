import { useContext, useEffect, useState } from 'react';
import { Link, useNavigate, Outlet, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { basvuruApi } from '../services/basvuruApi';
import BildirimDropdown from './BildirimDropdown';
import Icon from './Icon';

const advisorLinks = [
  { to: '/dashboard', label: 'Ana Sayfa', icon: 'home' },
  { to: '/dashboard/gelen-basvurular', label: 'Gelen Başvurular', icon: 'inbox' },
  { to: '/dashboard/ogrencilerim', label: 'Öğrencilerim', icon: 'users' },
  { to: '/dashboard/mesajlar', label: 'Mesajlar', icon: 'message' },
  { to: '/dashboard/duyurular', label: 'Duyurular', icon: 'bell' },
];

const studentLinksBasvuru = [
  { to: '/dashboard', label: 'Ana Sayfa', icon: 'home' },
  { to: '/dashboard/basvuru-olustur', label: 'Proje Başvurusu', icon: 'plus' },
  { to: '/dashboard/basvurularim', label: 'Başvurularım', icon: 'list' },
];

const studentLinksOnaylandi = [
  { to: '/dashboard', label: 'Ana Sayfa', icon: 'home' },
  { to: '/dashboard/proje-gantt', label: 'Proje Zaman Planı', icon: 'chart' },
  { to: '/dashboard/raporlarim', label: 'Haftalık Raporlarım', icon: 'clipboard' },
  { to: '/dashboard/dosyalarim', label: 'Proje Dosyalarım', icon: 'folder' },
  { to: '/dashboard/mesajlar', label: 'Mesajlar', icon: 'message' },
  { to: '/dashboard/duyurular', label: 'Duyurular', icon: 'bell' },
];

const DashboardLayout = () => {
  const auth = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const isAdvisor = auth?.user?.role === 'Advisor';
  const isStudent = auth?.user?.role === 'Student';

  const [onayliProjesi, setOnayliProjesi] = useState<boolean | null>(null);

  useEffect(() => {
    if (!isStudent) return;
    basvuruApi.beniminkileriGetir()
      .then(res => {
        const onaylandi = res.data.some((b: { durum: number }) => b.durum === 1);
        setOnayliProjesi(onaylandi);
      })
      .catch(() => setOnayliProjesi(false));
  }, [isStudent]);

  const getLinks = () => {
    if (isAdvisor) return advisorLinks;
    if (isStudent) {
      if (onayliProjesi === null) return [{ to: '/dashboard', label: 'Ana Sayfa', icon: '⊞' }];
      return onayliProjesi ? studentLinksOnaylandi : studentLinksBasvuru;
    }
    return [{ to: '/dashboard', label: 'Ana Sayfa', icon: '⊞' }];
  };

  const links = getLinks();

  const handleLogout = () => {
    auth?.logout();
    navigate('/login');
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
                {isAdvisor ? 'Danışman' : 'Öğrenci'}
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
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`sidebar-link ${location.pathname === link.to ? 'sidebar-link--active' : ''}`}
              >
                <Icon name={link.icon} />
                <span>{link.label}</span>
              </Link>
            ))}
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
