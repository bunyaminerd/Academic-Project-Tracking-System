import { useState, useEffect, useCallback } from 'react';
import { dosyaApi, type DosyaYanitDto, dosyaBoyutunuFormatla, dosyaIkonuGetir } from '../../services/dosyaApi';

const formatTarih = (iso: string) =>
  new Date(iso).toLocaleDateString('tr-TR', { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });

// Dosyaları hafta bazında gruplar. haftaNo yoksa "Genel" grubuna atar.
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

export default function DosyalarPage() {
  const [dosyalar, setDosyalar] = useState<DosyaYanitDto[]>([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState<string | null>(null);
  const [basari, setBasari] = useState<string | null>(null);
  const [silOnayId, setSilOnayId] = useState<number | null>(null);
  const token = localStorage.getItem('token');

  const yukle = useCallback(async () => {
    setYukleniyor(true);
    setHata(null);
    try {
      const res = await dosyaApi.benimkiler();
      setDosyalar(res.data);
    } catch {
      setHata('Dosyalar yüklenirken hata oluştu.');
    } finally {
      setYukleniyor(false);
    }
  }, []);

  useEffect(() => { yukle(); }, [yukle]);

  const silKayit = async (id: number) => {
    try {
      await dosyaApi.sil(id);
      setDosyalar(prev => prev.filter(d => d.id !== id));
      setBasari('Dosya silindi.');
      setSilOnayId(null);
    } catch {
      setHata('Dosya silinirken hata oluştu.');
      setSilOnayId(null);
    }
  };

  const indir = (id: number) => {
    const url = dosyaApi.indirUrl(id);
    if (token) {
      fetch(url, { headers: { Authorization: `Bearer ${token}` } })
        .then(r => r.blob())
        .then(blob => {
          const blobUrl = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = blobUrl;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(blobUrl);
        })
        .catch(() => setHata('İndirme sırasında hata oluştu.'));
    }
  };

  const gruplar = grupla(dosyalar);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Proje Dosyalarım</h1>
        <p className="page-subtitle">
          Haftalık raporlarınıza eklediğiniz belgeler ve proje dosyalarınız burada listelenir.
        </p>
      </div>

      {hata && (
        <div className="aptys-alert aptys-alert--error" role="alert">
          <span>{hata}</span>
          <button className="alert-close" onClick={() => setHata(null)}>✕</button>
        </div>
      )}
      {basari && (
        <div className="aptys-alert aptys-alert--success" role="alert">
          <span>{basari}</span>
          <button className="alert-close" onClick={() => setBasari(null)}>✕</button>
        </div>
      )}

      {yukleniyor ? (
        <div className="aptys-loading-wrap"><div className="aptys-spinner" /></div>
      ) : dosyalar.length === 0 ? (
        <div className="aptys-card">
          <div className="aptys-empty-state">
            <span className="aptys-empty-icon">—</span>
            <p>Henüz dosya yüklenmemiş.</p>
            <p className="aptys-empty-sub">Rapor eklerken isteğe bağlı belge ekleyebilirsiniz.</p>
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
                      {silOnayId === d.id ? (
                        <div className="sil-onay-row">
                          <span className="sil-onay-metin">Silinsin mi?</span>
                          <button className="aptys-btn aptys-btn-danger aptys-btn-xs" onClick={() => silKayit(d.id)}>Evet</button>
                          <button className="aptys-btn aptys-btn-ghost aptys-btn-xs" onClick={() => setSilOnayId(null)}>Hayır</button>
                        </div>
                      ) : (
                        <>
                          <button className="aptys-btn aptys-btn-secondary aptys-btn-sm" onClick={() => indir(d.id)}>İndir</button>
                          <button className="aptys-btn aptys-btn-ghost aptys-btn-sm aptys-btn--danger-ghost" onClick={() => setSilOnayId(d.id)}>Sil</button>
                        </>
                      )}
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
