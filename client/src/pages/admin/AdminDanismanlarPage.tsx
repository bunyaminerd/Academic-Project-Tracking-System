import React, { useEffect, useState } from 'react';
import { adminKullaniciApi, type AdminDanismanDto } from '../../services/adminKullaniciApi';

const AdminDanismanlarPage = () => {
  const [danismanlar, setDanismanlar] = useState<AdminDanismanDto[]>([]);
  const [yukleniyor, setYukleniyor] = useState(true);

  useEffect(() => {
    fetchDanismanlar();
  }, []);

  const fetchDanismanlar = async () => {
    try {
      setYukleniyor(true);
      const res = await adminKullaniciApi.danismanlariGetir();
      setDanismanlar(res.data);
    } catch (error) {
      console.error('Danışmanlar getirilemedi', error);
    } finally {
      setYukleniyor(false);
    }
  };

  const handleKontenjanGuncelle = async (id: string, currentVal: number) => {
    const newVal = prompt('Yeni kontenjan sayısını girin:', currentVal.toString());
    if (newVal === null) return;
    
    const parsed = parseInt(newVal, 10);
    if (isNaN(parsed) || parsed < 0) {
      alert('Geçerli bir sayı girmelisiniz.');
      return;
    }

    try {
      await adminKullaniciApi.kontenjanGuncelle(id, parsed);
      setDanismanlar(danismanlar.map(d => d.id === id ? { ...d, kontenjan: parsed } : d));
    } catch {
      alert('Kontenjan güncellenirken hata oluştu.');
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Danışman ve Kontenjan Yönetimi</h1>
        <p className="page-subtitle">Danışman hocaların alabileceği maksimum öğrenci sayısını (kontenjan) belirleyin.</p>
      </div>

      <div className="aptys-card">
        {yukleniyor ? (
          <div className="loading-spinner" />
        ) : (
          <table className="aptys-table">
            <thead>
              <tr>
                <th>Ad Soyad</th>
                <th>E-posta</th>
                <th style={{ textAlign: 'center' }}>Mevcut Öğrenci</th>
                <th style={{ textAlign: 'center' }}>Kontenjan</th>
                <th>İşlem</th>
              </tr>
            </thead>
            <tbody>
              {danismanlar.map(d => (
                <tr key={d.id}>
                  <td><strong>{d.adSoyad}</strong></td>
                  <td>{d.email}</td>
                  <td style={{ textAlign: 'center' }}>
                    <span className={`status-badge ${d.mevcutOgrenciSayisi >= d.kontenjan ? 'badge--danger' : 'badge--success'}`}>
                      {d.mevcutOgrenciSayisi}
                    </span>
                  </td>
                  <td style={{ textAlign: 'center', fontWeight: 'bold' }}>{d.kontenjan}</td>
                  <td>
                    <button 
                      className="aptys-btn aptys-btn-sm aptys-btn-primary"
                      onClick={() => handleKontenjanGuncelle(d.id, d.kontenjan)}
                    >
                      Güncelle
                    </button>
                  </td>
                </tr>
              ))}
              {danismanlar.length === 0 && (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center' }}>Danışman bulunamadı.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminDanismanlarPage;
