import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { onayliOgrencilerApi, type OnayliOgrenciDto } from '../../services/raporApi';

const formatTarih = (iso?: string) =>
  iso ? new Date(iso).toLocaleDateString('tr-TR', { day: '2-digit', month: 'long', year: 'numeric' }) : '—';

const OgrencilerPage = () => {
  const [ogrenciler, setOgrenciler] = useState<OnayliOgrenciDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    onayliOgrencilerApi.getir()
      .then(res => setOgrenciler(res.data))
      .catch(() => setError('Öğrenci listesi yüklenirken hata oluştu.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Öğrencilerim</h1>
        <p className="page-subtitle">
          Onayladığınız proje başvurularına ait öğrenciler ve haftalık raporları.
        </p>
      </div>

      {error && <div className="alert alert--error">{error}</div>}

      {loading ? (
        <div className="loading-state">
          <div className="loading-spinner" />
          <p>Öğrenciler yükleniyor…</p>
        </div>
      ) : ogrenciler.length === 0 ? (
        <div className="empty-state aptys-card">
          <div className="empty-state-icon">—</div>
          <h3>Henüz onaylı öğrenciniz yok</h3>
          <p>Proje başvurularını onayladığınızda öğrencileriniz burada listelenecektir.</p>
          <Link to="/dashboard/gelen-basvurular" className="aptys-btn aptys-btn-primary">
            Başvuruları İncele
          </Link>
        </div>
      ) : (
        <div className="ogrenci-grid">
          {ogrenciler.map(o => (
            <div key={o.ogrenciId} className="ogrenci-kart aptys-card">
              <div className="ogrenci-kart-ust">
                <div className="ogrenci-avatar">
                  {o.adSoyad.split(' ').map(k => k[0]).slice(0, 2).join('').toUpperCase()}
                </div>
                <div>
                  <h3 className="ogrenci-adi">{o.adSoyad}</h3>
                  <p className="ogrenci-email">{o.email}</p>
                </div>
              </div>
              <div className="ogrenci-proje">
                <span className="ogrenci-proje-etiket">Proje</span>
                <p className="ogrenci-proje-adi">{o.projeAdi}</p>
              </div>
              <div className="ogrenci-kart-footer">
                <span className="ogrenci-onay-tarihi">
                  Onay: {formatTarih(o.onayTarihi ?? undefined)}
                </span>
                <div className="ogrenci-kart-linkler">
                  <Link
                    to={`/dashboard/ogrenci/${o.ogrenciId}/gantt`}
                    className="ogrenci-link-item"
                  >
                    Gantt
                  </Link>
                  <Link
                    to={`/dashboard/ogrenci/${o.ogrenciId}/raporlar`}
                    className="ogrenci-link-item"
                  >
                    Raporlar
                  </Link>
                  <Link
                    to={`/dashboard/ogrenci/${o.ogrenciId}/dosyalar`}
                    className="ogrenci-link-item"
                  >
                    Dosyalar
                  </Link>
                  <Link
                    to={`/dashboard/ogrenci/${o.ogrenciId}/notlar`}
                    className="ogrenci-link-item"
                  >
                    Notlar
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OgrencilerPage;
