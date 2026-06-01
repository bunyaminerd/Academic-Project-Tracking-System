import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { raporApi } from '../../services/raporApi';
import ProjeNotDefteri from '../../components/ProjeNotDefteri';
import Icon from '../../components/Icon';

const OgrenciNotlariPage = () => {
  const { ogrenciId } = useParams<{ ogrenciId: string }>();
  const [ogrenciAdi, setOgrenciAdi] = useState('');
  const [projeAdi, setProjeAdi] = useState('');

  useEffect(() => {
    if (!ogrenciId) return;
    // Öğrenci bilgilerini almak için rapor servisini kullanabiliriz, 
    // ama sadece onaylı öğrenciler listesinden de bulabiliriz.
    // Basitçe:
    raporApi.ogrenciRaporlariniGetir(ogrenciId)
      .then(res => {
        if (res.data.length > 0) {
          setOgrenciAdi(res.data[0].ogrenciAdi);
        }
      })
      .catch(() => {});
  }, [ogrenciId]);

  return (
    <div className="page-container">
      <div className="back-nav">
        <Link to="/dashboard/ogrencilerim" className="aptys-back-link">
          ← Öğrencilerime Dön
        </Link>
      </div>

      <div className="page-header" style={{ marginBottom: '1.5rem' }}>
        <h1>Proje Notları</h1>
        <p className="page-subtitle">
          {ogrenciAdi ? `${ogrenciAdi} adlı öğrenciyle ortak proje not defteriniz.` : 'Öğrenciyle ortak proje not defteriniz.'}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem', height: 'calc(100vh - 200px)', minHeight: '500px' }}>
        <ProjeNotDefteri ogrenciId={ogrenciId || ''} />
      </div>
    </div>
  );
};

export default OgrenciNotlariPage;
