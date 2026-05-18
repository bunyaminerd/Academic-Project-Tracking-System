import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
  return (
    <div className="auth-layout">
      <header className="auth-header">
        <div className="auth-header-inner">
          <img src="/ksbu.jpg" alt="KSBÜ Logo" className="auth-logo" />
          <div className="aptys-brand">
            <span className="aptys-brand-icon">APTYS</span>
            <span className="aptys-brand-subtitle">Akademik Proje Takip ve Yönetim Sistemi</span>
          </div>
          <div className="auth-header-divider" />
          <p className="auth-header-instruction">
            Kütahya Sağlık Bilimleri Üniversitesi
          </p>
        </div>
      </header>

      <main className="auth-main">
        <Outlet />
      </main>

      <footer className="auth-footer">
        <p>© 2026 APTYS — Bitirme Projesi</p>
      </footer>
    </div>
  );
};

export default AuthLayout;
