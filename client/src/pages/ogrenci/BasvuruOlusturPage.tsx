import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { basvuruApi, kullaniciApi, type KullaniciYanitDto } from '../../services/basvuruApi';

const BasvuruOlusturPage = () => {
  const navigate = useNavigate();
  const [projeAdi, setProjeAdi] = useState('');
  const [aciklama, setAciklama] = useState('');
  const [danismanId, setDanismanId] = useState('');
  const [danismanlar, setDanismanlar] = useState<KullaniciYanitDto[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingDanismanlar, setLoadingDanismanlar] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    kullaniciApi.danismanlariGetir()
      .then(res => setDanismanlar(res.data))
      .catch(() => setError('Danışman listesi yüklenemedi.'))
      .finally(() => setLoadingDanismanlar(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await basvuruApi.olustur({ projeAdi, aciklama, danismanId });
      setSuccess(true);
      setTimeout(() => navigate('/dashboard/basvurularim'), 1500);
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Başvuru gönderilemedi. Lütfen tekrar deneyin.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Proje Başvurusu</h1>
        <p className="page-subtitle">
          Bitirme projeniz için başvuru formunu doldurun. Danışmanınız başvurunuzu
          inceleyerek onay veya ret kararı bildirecektir.
        </p>
      </div>

      <div className="form-card aptys-card">
        <div className="form-card-header">
          <span className="form-card-badge">Yeni Başvuru</span>
          <h2>Proje Bilgileri</h2>
        </div>

        {error && <div className="alert alert--error">{error}</div>}
        {success && (
          <div className="alert alert--success">
            Başvurunuz başarıyla gönderildi! Başvurularım sayfasına yönlendiriliyorsunuz…
          </div>
        )}

        <form onSubmit={handleSubmit} className="aptys-form">
          <div className="form-group">
            <label htmlFor="projeAdi">Proje Adı</label>
            <input
              id="projeAdi"
              type="text"
              className="aptys-input"
              value={projeAdi}
              onChange={e => setProjeAdi(e.target.value)}
              placeholder="Projenizin başlığını girin"
              maxLength={200}
              required
            />
            <span className="input-hint">{projeAdi.length}/200 karakter</span>
          </div>

          <div className="form-group">
            <label htmlFor="aciklama">Proje Açıklaması</label>
            <textarea
              id="aciklama"
              className="aptys-input aptys-textarea"
              value={aciklama}
              onChange={e => setAciklama(e.target.value)}
              placeholder="Projenizin kapsamını, hedeflerini ve yöntemlerini kısaca açıklayın…"
              rows={6}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="danisman">Danışman Seçimi</label>
            {loadingDanismanlar ? (
              <div className="aptys-input" style={{ color: 'var(--aptys-text-muted)' }}>
                Danışmanlar yükleniyor…
              </div>
            ) : (
              <select
                id="danisman"
                className="aptys-input aptys-select"
                value={danismanId}
                onChange={e => setDanismanId(e.target.value)}
                required
              >
                <option value="">— Danışman seçin —</option>
                {danismanlar.map(d => (
                  <option key={d.id} value={d.id}>
                    {d.adSoyad} ({d.email})
                  </option>
                ))}
              </select>
            )}
            {danismanlar.length === 0 && !loadingDanismanlar && (
              <span className="input-hint input-hint--warn">
                Sistemde kayıtlı danışman bulunmamaktadır.
              </span>
            )}
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="aptys-btn aptys-btn-secondary"
              onClick={() => navigate('/dashboard')}
            >
              İptal
            </button>
            <button
              type="submit"
              className="aptys-btn aptys-btn-primary"
              disabled={loading || success}
            >
              {loading ? 'Gönderiliyor…' : 'Başvuruyu Gönder'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BasvuruOlusturPage;
