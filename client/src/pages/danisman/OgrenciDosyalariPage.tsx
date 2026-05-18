import { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { dosyaApi, type DosyaYanitDto, dosyaBoyutunuFormatla, dosyaIkonuGetir } from '../../services/dosyaApi';

const formatTarih = (iso: string) =>
  new Date(iso).toLocaleDateString('tr-TR', { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });

function grupla(dosyalar: DosyaYanitDto[]): Map<string, DosyaYanitDto[]> {
  const map = new Map<string, DosyaYanitDto[]>();
  const sirali = [...dosyalar].sort((a, b) => {
    if (a.haftaNo == null && b.haftaNo == null) return 0;
    if (a.haftaNo == null) return 1;
    if (b.haftaNo == null) return -1;
    return a.haftaNo - b.haftaNo;
  });
  for (const d of sirali) {
    const anahtar = d.haftaNo != null ? `Hafta ${d.haftaNo}` : 'Genel';
    if (!map.has(anahtar)) map.set(anahtar, []);
    map.get(anahtar)!.push(d);
  }
  return map;
}

export default function OgrenciDosyalariPage() {
  const { ogrenciId } = useParams<{ ogrenciId: string }>();

  const [dosyalar, setDosyalar] = useState<DosyaYanitDto[]>([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState('');
  const token = localStorage.getItem('token');

  const yukle = useCallback(async () => {
    if (!ogrenciId) return;
    setYukleniyor(true);
    try {
      const res = await dosyaApi.ogrenciDosyalari(ogrenciId);
      setDosyalar(res.data);
    } catch {
      setHata('Dosyalar yüklenirken hata oluştu.');
    } finally {
      setYukleniyor(false);
    }
  }, [ogrenciId]);

  useEffect(() => { yukle(); }, [yukle]);

  const indir = (id: number, orijinalAd: string) => {
    const url = dosyaApi.indirUrl(id);
    if (token) {
      fetch(url, { headers: { Authorization: `Bearer ${token}` } })
        .then(r => r.blob())
        .then(blob => {
          const blobUrl = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = blobUrl;
          a.download = orijinalAd;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(blobUrl);
        })
        .catch(() => setHata('İndirme sırasında hata oluştu.'));
    }
  };

  const ogrenciAdi = dosyalar[0]?.ogrenciAdi ?? '';
  const projeAdi   = dosyalar[0]?.projeAdi   ?? '';
  const gruplar    = grupla(dosyalar);

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="back-nav">
          <Link to="/dashboard/ogrencilerim" className="aptys-back-link">← Öğrencilerim</Link>
        </div>
        <h1>Proje Dosyaları</h1>
        {ogrenciAdi && (
          <p className="page-subtitle">
            <strong>{ogrenciAdi}</strong>
            {projeAdi && <> — {projeAdi}</>}
          </p>
        )}
      </div>

      {hata && (
        <div className="aptys-alert aptys-alert--error" role="alert">
          <span>⚠ {hata}</span>
        </div>
      )}

      {yukleniyor ? (
        <div className="aptys-loading-wrap"><div className="aptys-spinner" /></div>
      ) : dosyalar.length === 0 ? (
        <div className="aptys-card">
          <div className="aptys-empty-state">
            <span className="aptys-empty-icon">📂</span>
            <p>Bu öğrenciye ait henüz dosya yüklenmemiş.</p>
          </div>
        </div>
      ) : (
        <>
          {Array.from(gruplar.entries()).map(([grup, liste]) => (
            <div key={grup} className="aptys-card dosya-grup-karti">
              <div className="dosya-grup-baslik">
                <span className="dosya-grup-etiket">{grup}</span>
                <span className="badge-sayac">{liste.length}</span>
              </div>
              <div className="dosya-listesi">
                {liste.map(d => (
                  <div key={d.id} className="dosya-satir">
                    <div className="dosya-ikon-alan">
                      <span className="dosya-ikon">{dosyaIkonuGetir(d.dosyaTuru, d.orijinalAd)}</span>
                    </div>
                    <div className="dosya-bilgi">
                      <span className="dosya-ad">{d.orijinalAd}</span>
                      <div className="dosya-meta">
                        <span className="dosya-meta-item">{dosyaBoyutunuFormatla(d.dosyaBoyutu)}</span>
                        <span className="dosya-meta-ayrac">·</span>
                        <span className="dosya-meta-item">{formatTarih(d.yuklemeTarihi)}</span>
                      </div>
                    </div>
                    <div className="dosya-eylemler">
                      <button
                        className="aptys-btn aptys-btn-secondary aptys-btn-sm"
                        onClick={() => indir(d.id, d.orijinalAd)}
                      >⬇ İndir</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  );
}
