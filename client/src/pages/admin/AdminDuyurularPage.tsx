import React, { useEffect, useState } from 'react';
import { sistemDuyuruApi, type SistemDuyuruDto } from '../../services/sistemDuyuruApi';
import Icon from '../../components/Icon';

const AdminDuyurularPage = () => {
  const [duyurular, setDuyurular] = useState<SistemDuyuruDto[]>([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [baslik, setBaslik] = useState('');
  const [mesaj, setMesaj] = useState('');
  const [ekleniyor, setEkleniyor] = useState(false);

  useEffect(() => {
    fetchDuyurular();
  }, []);

  const fetchDuyurular = async () => {
    try {
      setYukleniyor(true);
      const res = await sistemDuyuruApi.getAll();
      setDuyurular(res.data);
    } catch (error) {
      console.error('Duyurular getirilemedi', error);
    } finally {
      setYukleniyor(false);
    }
  };

  const handleEkle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!baslik || !mesaj) return;

    try {
      setEkleniyor(true);
      const res = await sistemDuyuruApi.olustur({ baslik, mesaj });
      setDuyurular([res.data, ...duyurular]);
      setBaslik('');
      setMesaj('');
    } catch {
      alert('Duyuru eklenirken hata oluştu.');
    } finally {
      setEkleniyor(false);
    }
  };

  const handleToggle = async (id: number) => {
    try {
      await sistemDuyuruApi.toggleDurum(id);
      setDuyurular(duyurular.map(d => d.id === id ? { ...d, aktifMi: !d.aktifMi } : d));
    } catch {
      alert('Durum güncellenirken hata oluştu.');
    }
  };

  const handleSil = async (id: number) => {
    if (!window.confirm('Bu duyuruyu silmek istediğinize emin misiniz?')) return;
    try {
      await sistemDuyuruApi.sil(id);
      setDuyurular(duyurular.filter(d => d.id !== id));
    } catch {
      alert('Duyuru silinirken hata oluştu.');
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Sistem Duyuruları</h1>
        <p className="page-subtitle">Sistemdeki tüm kullanıcılara görünecek genel duyurular oluşturun.</p>
      </div>

      <div className="aptys-card" style={{ marginBottom: '2rem' }}>
        <h3>Yeni Duyuru Ekle</h3>
        <form onSubmit={handleEkle} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
          <div className="form-group">
            <label>Duyuru Başlığı</label>
            <input 
              type="text" 
              className="form-control" 
              value={baslik} 
              onChange={e => setBaslik(e.target.value)} 
              required 
            />
          </div>
          <div className="form-group">
            <label>Duyuru Mesajı</label>
            <textarea 
              className="form-control" 
              rows={3} 
              value={mesaj} 
              onChange={e => setMesaj(e.target.value)} 
              required 
            />
          </div>
          <button type="submit" className="aptys-btn aptys-btn-primary" disabled={ekleniyor} style={{ alignSelf: 'flex-start' }}>
            <Icon name="plus" /> {ekleniyor ? 'Ekleniyor...' : 'Duyuruyu Yayınla'}
          </button>
        </form>
      </div>

      <div className="aptys-card">
        <h3>Mevcut Duyurular</h3>
        {yukleniyor ? (
          <div className="loading-spinner" />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
            {duyurular.map(d => (
              <div key={d.id} style={{ border: `1px solid ${d.aktifMi ? '#4299e1' : '#e2e8f0'}`, borderRadius: '8px', padding: '1rem', background: d.aktifMi ? '#ebf8ff' : '#fff' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <h4 style={{ margin: 0, color: '#2d3748' }}>{d.baslik}</h4>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button 
                      className={`aptys-btn aptys-btn-sm ${d.aktifMi ? 'aptys-btn-ghost' : 'aptys-btn-primary'}`} 
                      onClick={() => handleToggle(d.id!)}
                    >
                      {d.aktifMi ? 'Gizle' : 'Yayınla'}
                    </button>
                    <button 
                      className="aptys-btn aptys-btn-sm aptys-btn-danger" 
                      onClick={() => handleSil(d.id!)}
                    >
                      Sil
                    </button>
                  </div>
                </div>
                <p style={{ margin: 0, color: '#4a5568', fontSize: '0.95rem' }}>{d.mesaj}</p>
                <small style={{ color: '#a0aec0', display: 'block', marginTop: '0.5rem' }}>
                  {new Date(d.olusturulmaTarihi!).toLocaleString('tr-TR')}
                </small>
              </div>
            ))}
            {duyurular.length === 0 && <p className="dashboard-muted-text">Kayıtlı duyuru bulunmuyor.</p>}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDuyurularPage;
