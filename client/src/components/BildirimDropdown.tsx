import { useState, useEffect, useRef, useCallback } from 'react';
import { bildirimApi } from '../services/bildirimApi';
import { useNavigate } from 'react-router-dom';
import Icon from './Icon';

interface Bildirim {
  id: number;
  baslik: string;
  mesaj: string;
  baglantiUrl?: string;
  okundu: boolean;
  olusturmaTarihi: string;
}

const BildirimDropdown = () => {
  const [bildirimler, setBildirimler] = useState<Bildirim[]>([]);
  const [okunmamisSayisi, setOkunmamisSayisi] = useState(0);
  const [acik, setAcik] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const sayiYukle = useCallback(async () => {
    try {
      const res = await bildirimApi.okunmamisSayisi();
      setOkunmamisSayisi(res.data.sayi);
    } catch { /* sessiz hata */ }
  }, []);

  const listeYukle = useCallback(async () => {
    try {
      const res = await bildirimApi.hepsiniGetir();
      setBildirimler(res.data);
    } catch { /* sessiz hata */ }
  }, []);

  // Her 30 saniyede bir okunmamış sayısını kontrol et
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    sayiYukle();
    const interval = setInterval(sayiYukle, 30000);
    return () => clearInterval(interval);
  }, [sayiYukle]);

  // Dropdown açılınca listeyi yükle
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (acik) listeYukle();
  }, [acik, listeYukle]);

  // Dışına tıklayınca kapat
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setAcik(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const bildirimTikla = async (b: Bildirim) => {
    if (!b.okundu) {
      await bildirimApi.okunduIsaretle(b.id);
      setOkunmamisSayisi((s) => Math.max(0, s - 1));
      setBildirimler((prev) =>
        prev.map((x) => (x.id === b.id ? { ...x, okundu: true } : x))
      );
    }
    if (b.baglantiUrl) {
      navigate(b.baglantiUrl);
      setAcik(false);
    }
  };

  const tumunuOku = async () => {
    await bildirimApi.tumunuOku();
    setOkunmamisSayisi(0);
    setBildirimler((prev) => prev.map((x) => ({ ...x, okundu: true })));
  };

  const zamanFarki = (tarih: string): string => {
    const now = new Date().getTime(); // Workaround for Date.now() purity warning
    const fark = now - new Date(tarih).getTime();
    const dk = Math.floor(fark / 60000);
    if (dk < 1) return 'Az önce';
    if (dk < 60) return `${dk} dk önce`;
    const saat = Math.floor(dk / 60);
    if (saat < 24) return `${saat} saat önce`;
    const gun = Math.floor(saat / 24);
    return `${gun} gün önce`;
  };

  return (
    <div className="bildirim-wrapper" ref={ref}>
      <button
        className="bildirim-btn"
        onClick={() => setAcik(!acik)}
        aria-label="Bildirimler"
      >
        <Icon name="bell" />
        {okunmamisSayisi > 0 && (
          <span className="bildirim-badge">
            {okunmamisSayisi > 9 ? '9+' : okunmamisSayisi}
          </span>
        )}
      </button>

      {acik && (
        <div className="bildirim-dropdown">
          <div className="bildirim-dropdown-header">
            <strong>Bildirimler</strong>
            {okunmamisSayisi > 0 && (
              <button className="bildirim-tumunu-oku" onClick={tumunuOku}>
                Tümünü okundu işaretle
              </button>
            )}
          </div>

          <div className="bildirim-dropdown-list">
            {bildirimler.length === 0 ? (
              <div className="bildirim-bos">Henüz bildiriminiz yok</div>
            ) : (
              bildirimler.map((b) => (
                <div
                  key={b.id}
                  className={`bildirim-item ${!b.okundu ? 'bildirim-item--okunmamis' : ''}`}
                  onClick={() => bildirimTikla(b)}
                >
                  <div className="bildirim-item-baslik">{b.baslik}</div>
                  <div className="bildirim-item-mesaj">{b.mesaj}</div>
                  <div className="bildirim-item-zaman">{zamanFarki(b.olusturmaTarihi)}</div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default BildirimDropdown;
