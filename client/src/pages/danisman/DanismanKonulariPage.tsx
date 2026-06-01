import React, { useEffect, useState } from 'react';
import { danismanProjeKonusuApi, type DanismanProjeKonusuYanitDto } from '../../services/danismanProjeKonusuApi';
import Icon from '../../components/Icon';

const DanismanKonulariPage = () => {
  const [konular, setKonular] = useState<DanismanProjeKonusuYanitDto[]>([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [yeniBaslik, setYeniBaslik] = useState('');
  const [yeniAciklama, setYeniAciklama] = useState('');
  const [ekleniyor, setEkleniyor] = useState(false);

  useEffect(() => {
    fetchKonular();
  }, []);

  const fetchKonular = async () => {
    try {
      setYukleniyor(true);
      const res = await danismanProjeKonusuApi.kendiKonularimiGetir();
      setKonular(res.data);
    } catch (error) {
      console.error('Konular alınamadı', error);
    } finally {
      setYukleniyor(false);
    }
  };

  const handleEkle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!yeniBaslik || !yeniAciklama) return;

    try {
      setEkleniyor(true);
      const res = await danismanProjeKonusuApi.olustur({
        baslik: yeniBaslik,
        aciklama: yeniAciklama
      });
      setKonular([res.data, ...konular]);
      setYeniBaslik('');
      setYeniAciklama('');
    } catch (error) {
      console.error('Konu eklenemedi', error);
      alert('Konu eklenirken bir hata oluştu.');
    } finally {
      setEkleniyor(false);
    }
  };

  const handleSil = async (id: number) => {
    if (!window.confirm('Bu konuyu silmek istediğinize emin misiniz?')) return;
    try {
      await danismanProjeKonusuApi.sil(id);
      setKonular(konular.filter(k => k.id !== id));
    } catch (error) {
      console.error('Silinemedi', error);
      alert('Konu silinirken hata oluştu.');
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Proje Konusu Havuzum</h1>
        <p className="page-subtitle">Öğrencilerin dönem başında seçebilmesi için önereceğiniz proje konularını buradan yönetebilirsiniz.</p>
      </div>

      <div className="aptys-card" style={{ marginBottom: '2rem' }}>
        <h3>Yeni Konu Ekle</h3>
        <form onSubmit={handleEkle} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
          <div className="form-group">
            <label>Proje Başlığı</label>
            <input
              type="text"
              className="form-control"
              value={yeniBaslik}
              onChange={e => setYeniBaslik(e.target.value)}
              required
              maxLength={200}
              placeholder="Örn: Görüntü İşleme ile Yüz Tanıma"
            />
          </div>
          <div className="form-group">
            <label>Konu Açıklaması / Detaylar</label>
            <textarea
              className="form-control"
              value={yeniAciklama}
              onChange={e => setYeniAciklama(e.target.value)}
              required
              rows={3}
              placeholder="Projenin amacı, kullanılacak teknolojiler vb."
            />
          </div>
          <button type="submit" className="aptys-btn aptys-btn-primary" disabled={ekleniyor} style={{ alignSelf: 'flex-start' }}>
            <Icon name="plus" /> {ekleniyor ? 'Ekleniyor...' : 'Konuyu Havuza Ekle'}
          </button>
        </form>
      </div>

      <div className="aptys-card">
        <h3>Mevcut Konularım</h3>
        {yukleniyor ? (
          <div className="loading-spinner" />
        ) : konular.length === 0 ? (
          <p className="dashboard-muted-text">Henüz havuzunuza eklenmiş bir konu bulunmuyor.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
            {konular.map(konu => (
              <div key={konu.id} style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h4 style={{ margin: '0 0 0.5rem 0', color: '#2d3748' }}>{konu.baslik}</h4>
                  <p style={{ margin: 0, color: '#4a5568', fontSize: '0.9rem' }}>{konu.aciklama}</p>
                </div>
                <button
                  className="aptys-btn aptys-btn-danger aptys-btn-sm"
                  onClick={() => handleSil(konu.id)}
                  title="Sil"
                >
                  <Icon name="trash" /> Sil
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DanismanKonulariPage;
