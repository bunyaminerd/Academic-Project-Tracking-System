import React, { useState } from 'react';
import { adminKullaniciApi } from '../../services/adminKullaniciApi';
import Icon from '../../components/Icon';

const AdminOgrencilerPage = () => {
  const [file, setFile] = useState<File | null>(null);
  const [yukleniyor, setYukleniyor] = useState(false);
  const [sonuc, setSonuc] = useState<{ eklenenler: number; hatalilar: number; hataDetaylari: string[] } | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    try {
      setYukleniyor(true);
      setSonuc(null);
      const res = await adminKullaniciApi.excelOgrenciYukle(file);
      setSonuc(res.data);
      setFile(null);
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      alert(err.response?.data?.message || 'Yükleme sırasında hata oluştu.');
    } finally {
      setYukleniyor(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Toplu Öğrenci Ekleme (Excel)</h1>
        <p className="page-subtitle">Excel dosyası (.xlsx) yükleyerek sisteme toplu olarak öğrenci kaydedebilirsiniz.</p>
      </div>

      <div className="aptys-card" style={{ maxWidth: '600px' }}>
        <h3>Excel Formatı Nasıl Olmalı?</h3>
        <p className="dashboard-muted-text" style={{ marginBottom: '1.5rem' }}>
          Yükleyeceğiniz Excel dosyasının ilk satırı başlık olmalıdır. Sütunlar şu sırayla dizilmelidir:<br/><br/>
          <strong>A Sütunu:</strong> Ad Soyad<br/>
          <strong>B Sütunu:</strong> E-posta Adresi (Sisteme giriş için kullanıcı adı)<br/>
          <strong>C Sütunu:</strong> Öğrenci Numarası (Geçici şifre olarak kullanılacaktır)<br/><br/>
          <em>* Geçici şifre: ÖğrenciNumarasıAa! şeklinde atanır. Öğrenci numarası yoksa Aptys2026! olur.</em>
        </p>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <input 
            type="file" 
            accept=".xlsx" 
            onChange={handleFileChange}
            className="form-control"
            style={{ flex: 1 }}
          />
          <button 
            className="aptys-btn aptys-btn-primary" 
            onClick={handleUpload} 
            disabled={!file || yukleniyor}
          >
            <Icon name="plus" /> {yukleniyor ? 'İşleniyor...' : 'Yükle ve Kaydet'}
          </button>
        </div>

        {sonuc && (
          <div className="alert alert--success" style={{ marginTop: '2rem' }}>
            <h4>İşlem Özeti</h4>
            <p><strong>Başarıyla Eklenen Öğrenci Sayısı:</strong> {sonuc.eklenenler}</p>
            <p><strong>Hatalı/Eklenemeyen Sayısı:</strong> {sonuc.hatalilar}</p>
            {sonuc.hataDetaylari && sonuc.hataDetaylari.length > 0 && (
              <ul style={{ marginTop: '1rem', fontSize: '0.9rem' }}>
                {sonuc.hataDetaylari.map((h: string, i: number) => <li key={i}>{h}</li>)}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminOgrencilerPage;
