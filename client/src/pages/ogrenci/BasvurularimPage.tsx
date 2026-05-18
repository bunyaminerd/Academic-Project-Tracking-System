import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { basvuruApi, BasvuruDurumu, type BasvuruYanitDto } from '../../services/basvuruApi';

const durumRenk: Record<number, string> = {
  [BasvuruDurumu.Beklemede]: 'badge--beklemede',
  [BasvuruDurumu.Onaylandi]: 'badge--onaylandi',
  [BasvuruDurumu.Reddedildi]: 'badge--reddedildi',
};

const formatTarih = (iso: string) =>
  new Date(iso).toLocaleDateString('tr-TR', {
    day: '2-digit', month: 'long', year: 'numeric',
  });

const BasvurularimPage = () => {
  const [basvurular, setBasvurular] = useState<BasvuruYanitDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    basvuruApi.beniminkileriGetir()
      .then(res => setBasvurular(res.data))
      .catch(() => setError('Başvurular yüklenirken bir hata oluştu.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-container">
      <div className="page-header page-header--row">
        <div>
          <h1>Başvurularım</h1>
          <p className="page-subtitle">Gönderdiğiniz proje başvurularının durumunu buradan takip edebilirsiniz.</p>
        </div>
        <Link to="/dashboard/basvuru-olustur" className="aptys-btn aptys-btn-primary">
          + Yeni Başvuru
        </Link>
      </div>

      {error && <div className="alert alert--error">{error}</div>}

      {loading ? (
        <div className="loading-state">
          <div className="loading-spinner" />
          <p>Başvurular yükleniyor…</p>
        </div>
      ) : basvurular.length === 0 ? (
        <div className="empty-state aptys-card">
          <div className="empty-state-icon">—</div>
          <h3>Henüz başvurunuz yok</h3>
          <p>Bitirme projeniz için başvuru oluşturmaya başlayabilirsiniz.</p>
          <Link to="/dashboard/basvuru-olustur" className="aptys-btn aptys-btn-primary">
            İlk Başvuruyu Oluştur
          </Link>
        </div>
      ) : (
        <div className="basvuru-liste">
          {basvurular.map(b => (
            <div key={b.id} className="basvuru-kart aptys-card">
              <div className="basvuru-kart-header">
                <div>
                  <h3 className="basvuru-kart-baslik">{b.projeAdi}</h3>
                  <p className="basvuru-kart-meta">
                    Danışman: <strong>{b.danismanAdi}</strong>
                    &nbsp;·&nbsp;
                    {formatTarih(b.olusturulmaTarihi)}
                  </p>
                </div>
                <span className={`status-badge ${durumRenk[b.durum]}`}>
                  {b.durumMetni}
                </span>
              </div>

              <p className="basvuru-kart-aciklama">{b.aciklama}</p>

              {b.danismanNotu && (
                <div className="basvuru-danisman-notu">
                  <span className="danisman-notu-label">Danışman Notu</span>
                  <p>{b.danismanNotu}</p>
                </div>
              )}

              {b.guncellemeTarihi && (
                <p className="basvuru-guncelleme-tarihi">
                  Son güncelleme: {formatTarih(b.guncellemeTarihi)}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BasvurularimPage;
