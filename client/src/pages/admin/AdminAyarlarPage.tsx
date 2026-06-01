import React, { useEffect, useState } from 'react';
import { sistemAyarApi } from '../../services/sistemAyarApi';

const AdminAyarlarPage = () => {
  const [tercihSureciAktif, setTercihSureciAktif] = useState(false);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [kaydediliyor, setKaydediliyor] = useState(false);
  const [mesaj, setMesaj] = useState('');

  useEffect(() => {
    fetchAyar();
  }, []);

  const fetchAyar = async () => {
    try {
      setYukleniyor(true);
      const res = await sistemAyarApi.getir('TercihSureciAktifMi');
      setTercihSureciAktif(res.data.deger === 'true');
    } catch (error) {
      console.error('Ayar getirilemedi', error);
      // Varsayılan olarak kapalı kalsın
      setTercihSureciAktif(false);
    } finally {
      setYukleniyor(false);
    }
  };

  const handleToggle = async () => {
    try {
      setKaydediliyor(true);
      setMesaj('');
      const yeniDeger = !tercihSureciAktif;
      await sistemAyarApi.guncelle('TercihSureciAktifMi', yeniDeger.toString());
      setTercihSureciAktif(yeniDeger);
      setMesaj(yeniDeger ? 'Tercih süreci başarıyla AKTİF edildi.' : 'Tercih süreci başarıyla KAPATILDI.');
    } catch {
      setMesaj('Ayar güncellenirken bir hata oluştu.');
    } finally {
      setKaydediliyor(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Sistem Ayarları</h1>
        <p className="page-subtitle">Sistem genelindeki kısıtlamaları ve dönemleri buradan yönetebilirsiniz.</p>
      </div>

      <div className="aptys-card" style={{ maxWidth: '600px' }}>
        <h3>Danışman ve Konu Tercih Dönemi</h3>
        <p className="dashboard-muted-text" style={{ marginBottom: '1.5rem' }}>
          Dönem başındaki 2 haftalık süreci başlatmak için aşağıdaki butonu kullanın. Süreç aktif olduğunda öğrenciler sol menüde "Danışman/Konu Seçimi" ekranını görebilir. Kapalı olduğunda bu ekran gizlenir.
        </p>

        {yukleniyor ? (
          <div className="loading-spinner" />
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ fontWeight: 600, fontSize: '1.1rem', color: tercihSureciAktif ? '#2f855a' : '#c53030' }}>
              Durum: {tercihSureciAktif ? 'AÇIK (Aktif)' : 'KAPALI (Deaktif)'}
            </span>
            <button
              className={`aptys-btn ${tercihSureciAktif ? 'aptys-btn-danger' : 'aptys-btn-primary'}`}
              onClick={handleToggle}
              disabled={kaydediliyor}
            >
              {kaydediliyor ? 'Kaydediliyor...' : (tercihSureciAktif ? 'Süreci Bitir / Kapat' : 'Süreci Başlat / Aç')}
            </button>
          </div>
        )}

        {mesaj && (
          <div className={`alert ${mesaj.includes('hata') ? 'alert--error' : 'alert--success'}`} style={{ marginTop: '1rem' }}>
            {mesaj}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminAyarlarPage;
