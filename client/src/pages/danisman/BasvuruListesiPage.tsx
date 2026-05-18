import { useState, useEffect } from 'react';
import { basvuruApi, BasvuruDurumu, type BasvuruYanitDto, type BasvuruDurumGuncelleDto } from '../../services/basvuruApi';

type Filtre = 'tumu' | 'beklemede' | 'onaylandi' | 'reddedildi';

const filtreEtiket: Record<Filtre, string> = {
  tumu: 'Tümü',
  beklemede: 'Beklemede',
  onaylandi: 'Onaylananlar',
  reddedildi: 'Reddedilenler',
};

const durumRenk: Record<number, string> = {
  [BasvuruDurumu.Beklemede]: 'badge--beklemede',
  [BasvuruDurumu.Onaylandi]: 'badge--onaylandi',
  [BasvuruDurumu.Reddedildi]: 'badge--reddedildi',
};

const formatTarih = (iso: string) =>
  new Date(iso).toLocaleDateString('tr-TR', {
    day: '2-digit', month: 'long', year: 'numeric',
  });

interface KararModalProps {
  basvuru: BasvuruYanitDto;
  karar: 'onayla' | 'reddet';
  onConfirm: (not: string) => void;
  onCancel: () => void;
}

const KararModal = ({ basvuru, karar, onConfirm, onCancel }: KararModalProps) => {
  const [not, setNot] = useState('');
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-box aptys-card" onClick={e => e.stopPropagation()}>
        <h3>{karar === 'onayla' ? 'Başvuruyu Onayla' : 'Başvuruyu Reddet'}</h3>
        <p className="modal-proje-adi">"{basvuru.projeAdi}"</p>
        <p className="modal-ogrenci">Öğrenci: <strong>{basvuru.ogrenciAdi}</strong></p>

        <div className="form-group" style={{ marginTop: '1rem' }}>
          <label htmlFor="danisman-not">
            Danışman Notu {karar === 'reddet' && <span className="required-hint">(önerilir)</span>}
          </label>
          <textarea
            id="danisman-not"
            className="aptys-input aptys-textarea"
            value={not}
            onChange={e => setNot(e.target.value)}
            placeholder={
              karar === 'onayla'
                ? 'Öğrenciye teşvik edici bir not ekleyebilirsiniz…'
                : 'Lütfen ret gerekçenizi belirtin…'
            }
            rows={4}
          />
        </div>

        <div className="modal-actions">
          <button className="aptys-btn aptys-btn-secondary" onClick={onCancel}>
            İptal
          </button>
          <button
            className={`aptys-btn ${karar === 'onayla' ? 'aptys-btn-success' : 'aptys-btn-danger'}`}
            onClick={() => onConfirm(not)}
          >
            {karar === 'onayla' ? 'Onayla' : 'Reddet'}
          </button>
        </div>
      </div>
    </div>
  );
};

const BasvuruListesiPage = () => {
  const [basvurular, setBasvurular] = useState<BasvuruYanitDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filtre, setFiltre] = useState<Filtre>('tumu');
  const [modal, setModal] = useState<{ basvuru: BasvuruYanitDto; karar: 'onayla' | 'reddet' } | null>(null);
  const [islemYapiliyor, setIslemYapiliyor] = useState(false);

  useEffect(() => {
    yukle();
  }, []);

  const yukle = () => {
    setLoading(true);
    basvuruApi.gelenBasvurulariGetir()
      .then(res => setBasvurular(res.data))
      .catch(() => setError('Başvurular yüklenirken bir hata oluştu.'))
      .finally(() => setLoading(false));
  };

  const handleKarar = async (not: string) => {
    if (!modal) return;
    setIslemYapiliyor(true);
    const dto: BasvuruDurumGuncelleDto = {
      durum: modal.karar === 'onayla' ? BasvuruDurumu.Onaylandi : BasvuruDurumu.Reddedildi,
      danismanNotu: not || undefined,
    };
    try {
      const res = await basvuruApi.durumGuncelle(modal.basvuru.id, dto);
      setBasvurular(prev =>
        prev.map(b => (b.id === modal.basvuru.id ? res.data : b))
      );
      setModal(null);
    } catch {
      setError('İşlem sırasında bir hata oluştu. Lütfen tekrar deneyin.');
    } finally {
      setIslemYapiliyor(false);
    }
  };

  const filtrelenmis = basvurular.filter(b => {
    if (filtre === 'tumu') return true;
    if (filtre === 'beklemede') return b.durum === BasvuruDurumu.Beklemede;
    if (filtre === 'onaylandi') return b.durum === BasvuruDurumu.Onaylandi;
    if (filtre === 'reddedildi') return b.durum === BasvuruDurumu.Reddedildi;
    return true;
  });

  const bekleyenSayisi = basvurular.filter(b => b.durum === BasvuruDurumu.Beklemede).length;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Gelen Başvurular</h1>
        <p className="page-subtitle">
          Öğrencilerden gelen proje başvurularını inceleyin ve değerlendirin.
        </p>
      </div>

      {bekleyenSayisi > 0 && (
        <div className="alert alert--info">
          <strong>{bekleyenSayisi}</strong> bekleyen başvurunuz var.
        </div>
      )}

      {error && <div className="alert alert--error">{error}</div>}

      <div className="filtre-bar">
        {(Object.keys(filtreEtiket) as Filtre[]).map(f => (
          <button
            key={f}
            className={`filtre-btn ${filtre === f ? 'filtre-btn--aktif' : ''}`}
            onClick={() => setFiltre(f)}
          >
            {filtreEtiket[f]}
            {f === 'beklemede' && bekleyenSayisi > 0 && (
              <span className="filtre-badge">{bekleyenSayisi}</span>
            )}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="loading-spinner" />
          <p>Başvurular yükleniyor…</p>
        </div>
      ) : filtrelenmis.length === 0 ? (
        <div className="empty-state aptys-card">
          <div className="empty-state-icon">—</div>
          <h3>
            {filtre === 'tumu'
              ? 'Henüz başvuru gelmedi'
              : `${filtreEtiket[filtre]} kategorisinde başvuru yok`}
          </h3>
          <p>Öğrenciler başvuru yaptığında burada görünecektir.</p>
        </div>
      ) : (
        <div className="basvuru-liste">
          {filtrelenmis.map(b => (
            <div key={b.id} className="basvuru-kart aptys-card">
              <div className="basvuru-kart-header">
                <div>
                  <h3 className="basvuru-kart-baslik">{b.projeAdi}</h3>
                  <p className="basvuru-kart-meta">
                    Öğrenci: <strong>{b.ogrenciAdi}</strong>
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
                  <span className="danisman-notu-label">Notunuz</span>
                  <p>{b.danismanNotu}</p>
                </div>
              )}

              {b.durum === BasvuruDurumu.Beklemede && (
                <div className="basvuru-kart-actions">
                  <button
                    className="aptys-btn aptys-btn-success aptys-btn-sm"
                    onClick={() => setModal({ basvuru: b, karar: 'onayla' })}
                    disabled={islemYapiliyor}
                  >
                    ✓ Onayla
                  </button>
                  <button
                    className="aptys-btn aptys-btn-danger aptys-btn-sm"
                    onClick={() => setModal({ basvuru: b, karar: 'reddet' })}
                    disabled={islemYapiliyor}
                  >
                    ✗ Reddet
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {modal && (
        <KararModal
          basvuru={modal.basvuru}
          karar={modal.karar}
          onConfirm={handleKarar}
          onCancel={() => setModal(null)}
        />
      )}
    </div>
  );
};

export default BasvuruListesiPage;
