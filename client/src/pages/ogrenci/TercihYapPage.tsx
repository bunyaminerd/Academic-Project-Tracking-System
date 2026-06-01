import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { kullaniciApi, type KullaniciYanitDto } from '../../services/kullaniciApi';
import { danismanProjeKonusuApi, type DanismanProjeKonusuYanitDto } from '../../services/danismanProjeKonusuApi';
import { basvuruApi } from '../../services/basvuruApi';
import { sistemAyarApi } from '../../services/sistemAyarApi';

const TercihYapPage = () => {
  const navigate = useNavigate();
  const [danismanlar, setDanismanlar] = useState<KullaniciYanitDto[]>([]);
  const [konularListesi, setKonularListesi] = useState<Record<string, DanismanProjeKonusuYanitDto[]>>({});
  const [tercihDonemiAktif, setTercihDonemiAktif] = useState<boolean | null>(null);
  
  const [gonderiliyor, setGonderiliyor] = useState(false);
  const [aktifAdim, setAktifAdim] = useState<1 | 2 | 3>(1);

  // Form State - Her tercih için: danismanId, konuId, ozelProjeAdi, ozelAciklama
  const [tercihler, setTercihler] = useState<{
    danismanId: string;
    konuTuru: 'havuz' | 'ozel';
    danismanProjeKonusuId?: number;
    projeAdi: string;
    aciklama: string;
  }[]>([
    { danismanId: '', konuTuru: 'havuz', projeAdi: '', aciklama: '' },
    { danismanId: '', konuTuru: 'havuz', projeAdi: '', aciklama: '' },
    { danismanId: '', konuTuru: 'havuz', projeAdi: '', aciklama: '' },
  ]);

  useEffect(() => {
    // Tercih dönemini kontrol et
    sistemAyarApi.getir('TercihSureciAktifMi')
      .then(res => setTercihDonemiAktif(res.data.deger === 'true'))
      .catch(() => setTercihDonemiAktif(false));

    kullaniciApi.danismanlariGetir().then(res => setDanismanlar(res.data));
  }, []);


  const handleDanismanDegisti = async (sirasi: number, danismanId: string) => {
    const yeniTercihler = [...tercihler];
    yeniTercihler[sirasi].danismanId = danismanId;
    yeniTercihler[sirasi].danismanProjeKonusuId = undefined;
    setTercihler(yeniTercihler);

    if (danismanId && !konularListesi[danismanId]) {
      try {
        const res = await danismanProjeKonusuApi.danismanKonulariniGetir(danismanId);
        setKonularListesi(prev => ({ ...prev, [danismanId]: res.data }));
      } catch (error) {
        console.error('Konular getirilemedi', error);
      }
    }
  };

  const handleTercihDegisiklik = (sirasi: number, field: string, value: string | number) => {
    const yeniTercihler = [...tercihler];
    (yeniTercihler[sirasi] as unknown as Record<string, string | number>)[field] = value;
    setTercihler(yeniTercihler);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGonderiliyor(true);

    try {
      // 3 tercihi sırayla gönder
      for (let i = 0; i < 3; i++) {
        const t = tercihler[i];
        if (!t.danismanId) continue; // Boş bırakılmışsa atla (zorunlu da yapabiliriz)

        await basvuruApi.olustur({
          danismanId: t.danismanId,
          danismanProjeKonusuId: t.konuTuru === 'havuz' ? t.danismanProjeKonusuId : undefined,
          projeAdi: t.konuTuru === 'ozel' ? t.projeAdi : undefined,
          aciklama: t.konuTuru === 'ozel' ? t.aciklama : undefined,
          tercihSirasi: i + 1
        });
      }
      navigate('/dashboard/basvurularim');
    } catch (error) {
      console.error('Başvuru yapılamadı', error);
      alert('Tercihler kaydedilirken hata oluştu.');
    } finally {
      setGonderiliyor(false);
    }
  };

  const renderTercihAdimi = (sirasi: number) => {
    const index = sirasi - 1;
    const t = tercihler[index];
    const konular = konularListesi[t.danismanId] || [];

    return (
      <div className={`tercih-adimi ${aktifAdim === sirasi ? 'aktif' : 'gizli'}`}>
        <h3 style={{ marginBottom: '1rem', color: '#2b6cb0' }}>{sirasi}. Tercihiniz</h3>
        
        <div className="form-group">
          <label>Danışman Hoca Seçimi <span className="required">*</span></label>
          <select 
            className="form-control" 
            value={t.danismanId} 
            onChange={(e) => handleDanismanDegisti(index, e.target.value)}
            required={aktifAdim === sirasi}
          >
            <option value="">-- Danışman Seçin --</option>
            {danismanlar.map(d => (
              <option key={d.id} value={d.id}>{d.adSoyad}</option>
            ))}
          </select>
        </div>

        {t.danismanId && (
          <div className="form-group" style={{ marginTop: '1.5rem', background: '#f7fafc', padding: '1rem', borderRadius: '8px' }}>
            <label>Konu Seçimi <span className="required">*</span></label>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                <input 
                  type="radio" 
                  name={`konuTuru_${index}`} 
                  checked={t.konuTuru === 'havuz'} 
                  onChange={() => handleTercihDegisiklik(index, 'konuTuru', 'havuz')} 
                />
                Hocanın Konu Havuzundan Seç
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                <input 
                  type="radio" 
                  name={`konuTuru_${index}`} 
                  checked={t.konuTuru === 'ozel'} 
                  onChange={() => handleTercihDegisiklik(index, 'konuTuru', 'ozel')} 
                />
                Kendi Konumu Önermek İstiyorum
              </label>
            </div>

            {t.konuTuru === 'havuz' ? (
              <div className="form-group">
                <select 
                  className="form-control" 
                  value={t.danismanProjeKonusuId || ''} 
                  onChange={e => handleTercihDegisiklik(index, 'danismanProjeKonusuId', Number(e.target.value))}
                  required={t.konuTuru === 'havuz' && aktifAdim === sirasi}
                >
                  <option value="">-- Proje Konusu Seçin --</option>
                  {konular.map(k => (
                    <option key={k.id} value={k.id}>{k.baslik}</option>
                  ))}
                </select>
                {konular.length === 0 && <p style={{ color: '#e53e3e', fontSize: '0.85rem', marginTop: '0.5rem' }}>Bu danışmanın havuzunda konu bulunmuyor, kendi konunuzu önerebilirsiniz.</p>}
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="form-group">
                  <label>Önerdiğiniz Proje Başlığı</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    value={t.projeAdi} 
                    onChange={e => handleTercihDegisiklik(index, 'projeAdi', e.target.value)}
                    required={t.konuTuru === 'ozel' && aktifAdim === sirasi}
                    maxLength={200}
                  />
                </div>
                <div className="form-group">
                  <label>Proje Özeti ve Amacı</label>
                  <textarea 
                    className="form-control" 
                    rows={4} 
                    value={t.aciklama} 
                    onChange={e => handleTercihDegisiklik(index, 'aciklama', e.target.value)}
                    required={t.konuTuru === 'ozel' && aktifAdim === sirasi}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
          {sirasi > 1 ? (
            <button type="button" className="aptys-btn aptys-btn-ghost" onClick={() => setAktifAdim((sirasi - 1) as 1 | 2 | 3)}>
              ← Önceki
            </button>
          ) : <div></div>}
          
          {sirasi < 3 ? (
            <button 
              type="button" 
              className="aptys-btn aptys-btn-primary" 
              onClick={() => setAktifAdim((sirasi + 1) as 1 | 2 | 3)}
              disabled={!t.danismanId || (t.konuTuru === 'havuz' && !t.danismanProjeKonusuId && konular.length > 0) || (t.konuTuru === 'ozel' && (!t.projeAdi || !t.aciklama))}
            >
              Sonraki Adım →
            </button>
          ) : (
            <button 
              type="submit" 
              className="aptys-btn aptys-btn-primary" 
              disabled={gonderiliyor || !t.danismanId || (t.konuTuru === 'ozel' && (!t.projeAdi || !t.aciklama))}
            >
              {gonderiliyor ? 'Gönderiliyor...' : 'Tercihleri Tamamla'}
            </button>
          )}
        </div>
      </div>
    );
  };

  // Tercih dönemi kapalı uyarısı
  if (tercihDonemiAktif === null) {
    return (
      <div className="page-container">
        <div className="loading-state">
          <div className="loading-spinner" />
          <p>Dönem bilgisi kontrol ediliyor…</p>
        </div>
      </div>
    );
  }

  if (!tercihDonemiAktif) {
    return (
      <div className="page-container">
        <div className="page-header">
          <h1>Danışman ve Konu Seçimi</h1>
        </div>
        <div className="aptys-card" style={{ maxWidth: '600px', borderLeft: '4px solid #c53030' }}>
          <h3 style={{ color: '#c53030', marginBottom: '0.75rem' }}>⛔ Tercih Dönemi Kapalı</h3>
          <p style={{ color: '#4a5568' }}>
            Danışman ve konu seçim dönemi şu anda aktif değil. Dönem açıldığında bu sayfadan tercih yapabileceksiniz.
          </p>
          <p style={{ color: '#718096', fontSize: '0.9rem', marginTop: '0.5rem' }}>
            Dönem başlangıcı için lütfen bölümünüzü takip edin.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Danışman ve Konu Seçimi</h1>
        <p className="page-subtitle">Tercih dönemi bitmeden önce sırasıyla 3 farklı danışman ve konu tercihinde bulunun.</p>
      </div>

      <div className="aptys-card" style={{ maxWidth: '800px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', borderBottom: '2px solid #e2e8f0', paddingBottom: '1rem' }}>
          {[1, 2, 3].map(step => (
            <div key={step} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: aktifAdim === step ? 1 : 0.5 }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: aktifAdim === step ? '#3182ce' : '#cbd5e0', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                {step}
              </div>
              <span style={{ fontWeight: aktifAdim === step ? 600 : 400 }}>{step}. Tercih</span>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          {renderTercihAdimi(1)}
          {renderTercihAdimi(2)}
          {renderTercihAdimi(3)}
        </form>
      </div>
    </div>
  );

};

export default TercihYapPage;
