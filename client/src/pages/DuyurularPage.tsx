import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { danismanDuyuruApi, type DuyuruYanitDto } from '../services/danismanDuyuruApi';

const DuyurularPage = () => {
  const auth = useContext(AuthContext);
  const isAdvisor = auth?.user?.role === 'Advisor';
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState('');
  const [duyurular, setDuyurular] = useState<DuyuruYanitDto[]>([]);
  const [duyuruBaslik, setDuyuruBaslik] = useState('');
  const [duyuruIcerik, setDuyuruIcerik] = useState('');
  const [duyuruGonderiliyor, setDuyuruGonderiliyor] = useState(false);

  useEffect(() => {
    let aktif = true;
    const yukle = async () => {
      setYukleniyor(true);
      setHata('');
      try {
        const res = isAdvisor
          ? await danismanDuyuruApi.benimDuyurularim()
          : await danismanDuyuruApi.ogrenciDuyurulari();
        if (!aktif) return;
        setDuyurular(res.data);
      } catch {
        if (!aktif) return;
        setHata('Duyurular yüklenirken bir hata oluştu.');
      } finally {
        if (aktif) setYukleniyor(false);
      }
    };

    yukle();
    return () => {
      aktif = false;
    };
  }, [isAdvisor]);

  const duyuruGonder = async () => {
    if (!isAdvisor) return;
    if (!duyuruBaslik.trim() || !duyuruIcerik.trim()) return;

    setDuyuruGonderiliyor(true);
    setHata('');
    try {
      const res = await danismanDuyuruApi.olustur({
        baslik: duyuruBaslik.trim(),
        icerik: duyuruIcerik.trim(),
      });
      setDuyurular(prev => [res.data, ...prev]);
      setDuyuruBaslik('');
      setDuyuruIcerik('');
    } catch {
      setHata('Duyuru gönderilirken bir hata oluştu.');
    } finally {
      setDuyuruGonderiliyor(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Duyurular</h1>
        <p className="page-subtitle">
          {isAdvisor
            ? 'Onaylı öğrencileriniz için duyuru paylaşın ve geçmiş duyurularınızı yönetin.'
            : 'Danışmanınız tarafından paylaşılan tüm duyuruları buradan takip edin.'}
        </p>
      </div>

      {hata && <div className="alert alert--error">{hata}</div>}

      {isAdvisor && (
        <div className="aptys-card duyuru-page-form-card">
          <span className="dashboard-stat-label">Tüm Öğrencilere Duyuru</span>
          <div className="dashboard-duyuru-form">
            <input
              className="aptys-input"
              placeholder="Duyuru başlığı"
              value={duyuruBaslik}
              onChange={(e) => setDuyuruBaslik(e.target.value)}
              maxLength={120}
            />
            <textarea
              className="aptys-input aptys-textarea"
              placeholder="Onaylı tüm öğrencilerinize iletilecek duyuru metni"
              value={duyuruIcerik}
              onChange={(e) => setDuyuruIcerik(e.target.value)}
              rows={4}
              maxLength={800}
            />
            <button
              className="aptys-btn aptys-btn-primary"
              onClick={duyuruGonder}
              disabled={duyuruGonderiliyor || !duyuruBaslik.trim() || !duyuruIcerik.trim()}
            >
              {duyuruGonderiliyor ? 'Gönderiliyor…' : 'Duyuru Gönder'}
            </button>
          </div>
        </div>
      )}

      <div className="aptys-card">
        <span className="dashboard-stat-label">
          {isAdvisor ? 'Paylaştığınız Duyurular' : 'Danışman Duyuruları'}
        </span>

        {yukleniyor ? (
          <div className="loading-state">
            <div className="loading-spinner" />
            <p>Duyurular yükleniyor…</p>
          </div>
        ) : (
          <div className="dashboard-duyuru-list">
            {duyurular.length === 0 ? (
              <p className="dashboard-muted-text">
                {isAdvisor
                  ? 'Henüz duyuru paylaşmadınız.'
                  : 'Danışmanınızdan henüz duyuru bulunmuyor.'}
              </p>
            ) : (
              duyurular.map((d) => (
                <div key={d.id} className="dashboard-duyuru-item">
                  <strong>{d.baslik}</strong>
                  <p>{d.icerik}</p>
                  <span>
                    {isAdvisor
                      ? new Date(d.olusturulmaTarihi).toLocaleString('tr-TR')
                      : `${d.danismanAdi} · ${new Date(d.olusturulmaTarihi).toLocaleDateString('tr-TR')}`}
                  </span>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DuyurularPage;
