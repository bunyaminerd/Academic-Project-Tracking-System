import React, { useState, useEffect, useContext } from 'react';
import { projeNotuApi, type ProjeNotuDto } from '../services/projeNotuApi';
import { AuthContext } from '../context/AuthContext';
import Icon from './Icon';

interface Props {
  ogrenciId: string;
}

const ProjeNotDefteri: React.FC<Props> = ({ ogrenciId }) => {
  const auth = useContext(AuthContext);
  const [notlar, setNotlar] = useState<ProjeNotuDto[]>([]);
  const [yeniNot, setYeniNot] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!ogrenciId) return;
    setLoading(true);
    projeNotuApi.notlariGetir(ogrenciId)
      .then(res => setNotlar(res.data))
      .catch(() => setError('Notlar yüklenemedi.'))
      .finally(() => setLoading(false));
  }, [ogrenciId]);

  const handleEkle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!yeniNot.trim()) return;

    setSubmitting(true);
    try {
      const res = await projeNotuApi.notEkle(ogrenciId, yeniNot);
      setNotlar(prev => [res.data, ...prev]);
      setYeniNot('');
    } catch {
      alert('Not eklenirken bir hata oluştu.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSil = async (id: number) => {
    if (!window.confirm('Bu notu silmek istediğinize emin misiniz?')) return;
    try {
      await projeNotuApi.notSil(id);
      setNotlar(prev => prev.filter(n => n.id !== id));
    } catch {
      alert('Not silinemedi.');
    }
  };

  if (loading) {
    return (
      <div className="aptys-card" style={{ height: '100%', minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="loading-spinner" />
      </div>
    );
  }

  return (
    <div className="aptys-card" style={{ display: 'flex', flexDirection: 'column', height: '100%', minHeight: '400px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', paddingBottom: '0.75rem', borderBottom: '1px solid #e2e8f0' }}>
        <Icon name="edit" />
        <h3 style={{ margin: 0, color: '#2c5282' }}>Proje Not Defteri</h3>
      </div>

      {error && <div className="alert alert--error">{error}</div>}

      <div style={{ flex: 1, overflowY: 'auto', marginBottom: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingRight: '0.5rem' }}>
        {notlar.length === 0 ? (
          <div className="empty-state" style={{ margin: 'auto', opacity: 0.7 }}>
            <p>Henüz hiç not eklenmemiş.</p>
          </div>
        ) : (
          notlar.map(n => (
            <div key={n.id} style={{ 
              padding: '0.75rem', 
              borderRadius: '8px', 
              background: n.yazanId === auth?.user?.sub ? '#ebf8ff' : '#f7fafc',
              border: `1px solid ${n.yazanId === auth?.user?.sub ? '#bee3f8' : '#e2e8f0'}`,
              alignSelf: n.yazanId === auth?.user?.sub ? 'flex-end' : 'flex-start',
              maxWidth: '85%'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem', gap: '1rem', alignItems: 'center' }}>
                <strong style={{ fontSize: '0.75rem', color: '#4a5568' }}>{n.yazanAdi}</strong>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.7rem', color: '#a0aec0' }}>
                    {new Date(n.olusturulmaTarihi).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                  </span>
                  {n.benimMi && (
                    <button onClick={() => handleSil(n.id)} className="alert-close" title="Notu Sil" style={{ color: '#e53e3e', fontSize: '0.875rem' }}>
                      &times;
                    </button>
                  )}
                </div>
              </div>
              <p style={{ margin: 0, fontSize: '0.875rem', color: '#2d3748', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                {n.icerik}
              </p>
            </div>
          ))
        )}
      </div>

      <form onSubmit={handleEkle} style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
        <textarea
          className="form-input"
          value={yeniNot}
          onChange={(e) => setYeniNot(e.target.value)}
          placeholder="Notunuzu yazın..."
          style={{ minHeight: '40px', height: '40px', resize: 'none', flex: 1, padding: '0.5rem 0.75rem' }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleEkle(e);
            }
          }}
        />
        <button type="submit" disabled={submitting || !yeniNot.trim()} className="aptys-btn aptys-btn-primary" style={{ padding: '0 1rem', height: '40px' }}>
          {submitting ? '...' : 'Ekle'}
        </button>
      </form>
    </div>
  );
};

export default ProjeNotDefteri;
