import { useState, useEffect, useCallback, useRef } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts';
import { raporApi, type RaporYanitDto, type RaporOlusturDto, type RaporGuncelleDto } from '../../services/raporApi';
import { raporTalebiApi } from '../../services/raporTalebiApi';
import type { TalepYanitDto } from '../../services/raporTalebiApi';
import { ganttApi, type GorevYanitDto } from '../../services/ganttApi';
import { dosyaApi, dosyaIkonuGetir } from '../../services/dosyaApi';
import { geriBildirimApi, durumRengi } from '../../services/geriBildirimApi';
import type { GeriBildirimYanitDto } from '../../services/geriBildirimApi';

const IzinVerilenUzantilar = '.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.zip,.rar,.png,.jpg,.jpeg';

const formatTarih = (iso: string) =>
  new Date(iso).toLocaleDateString('tr-TR', { day: '2-digit', month: 'long', year: 'numeric' });

const bugunIso = () => new Date().toISOString();

const raporlariYenidenSirala = (liste: RaporYanitDto[]) =>
  [...liste].sort((a, b) => {
    const aTarih = new Date(a.olusturulmaTarihi).getTime();
    const bTarih = new Date(b.olusturulmaTarihi).getTime();
    if (aTarih !== bTarih) return bTarih - aTarih;
    return b.id - a.id;
  });

/* ── Rapor Formu ── */
interface RaporFormProps {
  mevcutRapor?: RaporYanitDto;
  kullanilanHaftalar: number[];
  onKaydet: (dto: RaporOlusturDto | RaporGuncelleDto, id?: number, dosya?: File | null) => Promise<void>;
  onIptal: () => void;
  yukleniyor: boolean;
}

const RaporForm = ({ mevcutRapor, kullanilanHaftalar, onKaydet, onIptal, yukleniyor }: RaporFormProps) => {
  const [haftaNo, setHaftaNo] = useState(mevcutRapor?.haftaNo ?? 1);
  const [baslik, setBaslik] = useState(mevcutRapor?.baslik ?? '');
  const [icerik, setIcerik] = useState(mevcutRapor?.icerik ?? '');
  const [tamamlandi, setTamamlandi] = useState(mevcutRapor?.tamamlandi ?? false);
  const [seciliDosya, setSeciliDosya] = useState<File | null>(null);
  const dosyaInputRef = useRef<HTMLInputElement>(null);

  const duzenleme = !!mevcutRapor;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (duzenleme) {
      await onKaydet(
        { baslik, icerik, tamamlandi, raporTarihi: mevcutRapor!.raporTarihi },
        mevcutRapor!.id,
        null
      );
    } else {
      await onKaydet({ haftaNo, baslik, icerik, tamamlandi, raporTarihi: bugunIso() }, undefined, seciliDosya);
    }
  };

  const handleDosyaSec = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSeciliDosya(e.target.files?.[0] ?? null);
  };

  const dosyaTemizle = () => {
    setSeciliDosya(null);
    if (dosyaInputRef.current) dosyaInputRef.current.value = '';
  };

  return (
    <div className="form-card aptys-card" style={{ marginBottom: '2rem' }}>
      <div className="form-card-header">
        <span className="form-card-badge">{duzenleme ? 'Raporu Düzenle' : 'Yeni Haftalık Rapor'}</span>
        <h2>{duzenleme ? `${mevcutRapor!.haftaNo}. Hafta Raporu` : 'Haftalık Rapor Ekle'}</h2>
      </div>

      <form onSubmit={handleSubmit} className="aptys-form">
        {!duzenleme && (
          <div className="form-group">
            <label htmlFor="haftaNo">Hafta Numarası</label>
            <select
              id="haftaNo"
              className="aptys-input aptys-select"
              value={haftaNo}
              onChange={e => setHaftaNo(Number(e.target.value))}
              required
            >
              {Array.from({ length: 16 }, (_, i) => i + 1).map(n => (
                <option key={n} value={n} disabled={kullanilanHaftalar.includes(n)}>
                  {n}. Hafta {kullanilanHaftalar.includes(n) ? '(mevcut)' : ''}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="form-group">
          <label htmlFor="baslik">Rapor Başlığı</label>
          <input
            id="baslik"
            type="text"
            className="aptys-input"
            value={baslik}
            onChange={e => setBaslik(e.target.value)}
            placeholder="Bu hafta ne üzerine çalıştınız?"
            maxLength={200}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="icerik">Çalışma İçeriği</label>
          <textarea
            id="icerik"
            className="aptys-input aptys-textarea"
            value={icerik}
            onChange={e => setIcerik(e.target.value)}
            placeholder="Bu hafta gerçekleştirdiğiniz çalışmaları, karşılaştığınız zorlukları ve çözüm yöntemlerinizi açıklayın…"
            rows={6}
            required
          />
        </div>

        <div className="form-group form-group--checkbox">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={tamamlandi}
              onChange={e => setTamamlandi(e.target.checked)}
              className="aptys-checkbox"
            />
            <span>Bu haftanın çalışmalarını tamamladım</span>
          </label>
        </div>

        {!duzenleme && (
          <div className="form-group">
            <label className="rapor-dosya-label">
              Belge Ekle
              <span className="form-optional"> — isteğe bağlı</span>
            </label>
            {seciliDosya ? (
              <div className="rapor-dosya-secili">
                <span className="dosya-ikon">{dosyaIkonuGetir('', seciliDosya.name)}</span>
                <span className="rapor-dosya-ad">{seciliDosya.name}</span>
                <button
                  type="button"
                  className="rapor-dosya-temizle"
                  onClick={dosyaTemizle}
                  title="Kaldır"
                >✕</button>
              </div>
            ) : (
              <button
                type="button"
                className="rapor-dosya-sec-btn"
                onClick={() => dosyaInputRef.current?.click()}
              >
                Dosya Seç
              </button>
            )}
            <input
              ref={dosyaInputRef}
              type="file"
              accept={IzinVerilenUzantilar}
              style={{ display: 'none' }}
              onChange={handleDosyaSec}
            />
            <p className="form-hint">PDF, Word, Excel, PowerPoint, ZIP, görsel (maks. 25 MB)</p>
          </div>
        )}

        <div className="form-actions">
          <button type="button" className="aptys-btn aptys-btn-secondary" onClick={onIptal}>
            İptal
          </button>
          <button type="submit" className="aptys-btn aptys-btn-primary" disabled={yukleniyor}>
            {yukleniyor ? 'Kaydediliyor…' : duzenleme ? 'Güncelle' : 'Raporu Kaydet'}
          </button>
        </div>
      </form>
    </div>
  );
};

/* ── Grafik bileşeni ── */
const IlerlemeGrafigi = ({ raporlar, gorevler }: { raporlar: RaporYanitDto[]; gorevler: GorevYanitDto[] }) => {
  const planlananHaftaSeti = new Set<number>();
  gorevler.forEach(g => {
    for (let h = g.baslangicHaftasi; h <= g.bitisHaftasi; h += 1) {
      planlananHaftaSeti.add(h);
    }
  });
  const planlananHaftalar = Array.from(planlananHaftaSeti).sort((a, b) => a - b);
  const toplamPlanlananHafta = planlananHaftalar.length;

  const raporHaftaSeti = new Set(
    raporlar
      .map(r => r.haftaNo)
      .filter(h => planlananHaftaSeti.has(h))
  );

  const maxHafta = Math.max(
    16,
    ...raporlar.map(r => r.haftaNo),
    ...gorevler.map(g => g.bitisHaftasi)
  );
  const haftalar = Array.from({ length: maxHafta }, (_, i) => i + 1);

  const veri = haftalar.map((haftaNo) => {
    const buHaftayaKadarPlanlanan = planlananHaftalar.filter(h => h <= haftaNo).length;
    const buHaftayaKadarRaporlanan = Array.from(raporHaftaSeti).filter(h => h <= haftaNo).length;

    const planlananYuzde = toplamPlanlananHafta > 0
      ? Math.round((buHaftayaKadarPlanlanan / toplamPlanlananHafta) * 100)
      : 0;
    const gerceklesenYuzde = toplamPlanlananHafta > 0
      ? Math.min(Math.round((buHaftayaKadarRaporlanan / toplamPlanlananHafta) * 100), 100)
      : 0;

    return {
      hafta: `H${haftaNo}`,
      planlananYuzde,
      gerceklesenYuzde,
    };
  });

  const sonVeri = veri[veri.length - 1] ?? { planlananYuzde: 0, gerceklesenYuzde: 0 };

  return (
    <div className="aptys-card grafik-kart">
      <div className="grafik-kart-baslik">
        <h3>Planlanan vs Gerçekleşen (Gantt Entegre)</h3>
        <div className="grafik-istatistik">
          <span className="istatistik-etiket">Plan / Gerçek</span>
          <span className="istatistik-deger">{sonVeri.planlananYuzde}% / {sonVeri.gerceklesenYuzde}%</span>
        </div>
      </div>

      {toplamPlanlananHafta === 0 ? (
        <p className="grafik-bos-mesaj">Karşılaştırma grafiği için önce Gantt planına görev ekleyin.</p>
      ) : (
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={veri} margin={{ top: 8, right: 16, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="hafta" tick={{ fontSize: 12, fill: '#718096' }} />
            <YAxis domain={[0, 100]} tickFormatter={(v) => `${v}%`} tick={{ fontSize: 12, fill: '#718096' }} />
            <Tooltip
              formatter={(value) => {
                const hamDeger = Array.isArray(value) ? value[0] : value;
                return [`${Number(hamDeger)}%`];
              }}
              labelFormatter={(label) => `${String(label ?? '').replace('H', '')}. Hafta`}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="planlananYuzde"
              name="Planlanan"
              stroke="#2c5282"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="gerceklesenYuzde"
              name="Gerçekleşen"
              stroke="#276749"
              strokeWidth={2.5}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
};

/* ── Ana Sayfa ── */
const RaporlarPage = () => {
  const [raporlar, setRaporlar] = useState<RaporYanitDto[]>([]);
  const [gorevler, setGorevler] = useState<GorevYanitDto[]>([]);
  const [bekleyenTalepler, setBekleyenTalepler] = useState<TalepYanitDto[]>([]);
  const [bildirimleriMap, setBildirimleriMap] = useState<Map<number, GeriBildirimYanitDto>>(new Map());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formAcik, setFormAcik] = useState(false);
  const [duzenlenecek, setDuzenlenecek] = useState<RaporYanitDto | undefined>();
  const [islemYapiliyor, setIslemYapiliyor] = useState(false);
  const [silOnay, setSilOnay] = useState<number | null>(null);

  const yukle = useCallback(async () => {
    setLoading(true);
    try {
      const [raporRes, talepRes, gorevRes] = await Promise.all([
        raporApi.beniminkileriGetir(),
        raporTalebiApi.bekleyenTalepleri(),
        ganttApi.getGorevler(),
      ]);
      setRaporlar(raporlariYenidenSirala(raporRes.data));
      setBekleyenTalepler(talepRes.data);
      setGorevler([...gorevRes.data].sort((a, b) => a.sira - b.sira || a.baslangicHaftasi - b.baslangicHaftasi));

      // Her rapor için geri bildirimleri getir
      const bildirimler = await Promise.allSettled(
        raporRes.data.map((r: RaporYanitDto) =>
          geriBildirimApi.raporaBildirimGetir(r.id).then(res => ({ raporId: r.id, data: res.data }))
        )
      );
      const map = new Map<number, GeriBildirimYanitDto>();
      bildirimler.forEach(sonuc => {
        if (sonuc.status === 'fulfilled' && sonuc.value?.data) {
          map.set(sonuc.value.raporId, sonuc.value.data);
        }
      });
      setBildirimleriMap(map);
    } catch {
      setError('Veriler yüklenirken bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { yukle(); }, [yukle]);

  const handleKaydet = async (dto: RaporOlusturDto | RaporGuncelleDto, id?: number, dosya?: File | null) => {
    setIslemYapiliyor(true);
    setError('');
    try {
      if (id !== undefined) {
        const res = await raporApi.guncelle(id, dto as RaporGuncelleDto);
        setRaporlar(prev => raporlariYenidenSirala(prev.map(r => (r.id === id ? res.data : r))));
      } else {
        const res = await raporApi.olustur(dto as RaporOlusturDto);
        setRaporlar(prev => raporlariYenidenSirala([...prev, res.data]));
        // Seçili dosya varsa otomatik yükle (haftaNo ile ilişkilendir)
        if (dosya) {
          try {
            const haftaNoVal = (dto as RaporOlusturDto).haftaNo ?? undefined;
            await dosyaApi.yukle(dosya, haftaNoVal);
          } catch {
            // Dosya yükleme başarısız olsa bile rapor kaydedildi, sessizce devam et
          }
        }
        // Talepleri yenile (rapor kaydedince bekleyen talepler kapanmış olabilir)
        raporTalebiApi.bekleyenTalepleri().then(r => setBekleyenTalepler(r.data)).catch(() => {});
      }
      setFormAcik(false);
      setDuzenlenecek(undefined);
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message
        || 'İşlem sırasında bir hata oluştu.';
      setError(msg);
    } finally {
      setIslemYapiliyor(false);
    }
  };

  const handleSil = async (id: number) => {
    setIslemYapiliyor(true);
    try {
      await raporApi.sil(id);
      setRaporlar(prev => prev.filter(r => r.id !== id));
      setSilOnay(null);
    } catch {
      setError('Rapor silinirken hata oluştu.');
    } finally {
      setIslemYapiliyor(false);
    }
  };

  const kullanilanHaftalar = raporlar.map(r => r.haftaNo);
  const projeAdi = raporlar[0]?.projeAdi;

  return (
    <div className="page-container">
      <div className="page-header page-header--row">
        <div>
          <h1>Haftalık Raporlarım</h1>
          <p className="page-subtitle">
            {projeAdi
              ? <><strong>{projeAdi}</strong> projesi için haftalık ilerleme raporlarınız</>
              : 'Haftalık çalışmalarınızı kaydedin ve ilerlemenizi takip edin.'}
          </p>
        </div>
        {!formAcik && (
          <button
            className="aptys-btn aptys-btn-primary"
            onClick={() => { setDuzenlenecek(undefined); setFormAcik(true); }}
          >
            + Rapor Ekle
          </button>
        )}
      </div>

      {error && <div className="alert alert--error">{error}</div>}

      {/* Bekleyen rapor talepleri */}
      {bekleyenTalepler.length > 0 && (
        <div className="talep-bildirim-alani">
          {bekleyenTalepler.map(t => (
            <div key={t.id} className="talep-bildirim">
              <span className="talep-bildirim-ikon">!</span>
              <div className="talep-bildirim-metin">
                <strong>Danışmanınız rapor talep etti</strong>
                {t.haftaNo && <span className="talep-bildirim-hafta"> — Hafta {t.haftaNo}</span>}
                {t.mesaj && <p className="talep-bildirim-mesaj">"{t.mesaj}"</p>}
                <span className="talep-bildirim-tarih">
                  {new Date(t.olusturulmaTarihi).toLocaleDateString('tr-TR', { day: '2-digit', month: 'long' })}
                </span>
              </div>
              {t.haftaNo && (
                <button
                  className="aptys-btn aptys-btn-primary aptys-btn-sm"
                  onClick={() => {
                    setDuzenlenecek(undefined);
                    setFormAcik(true);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  Rapor Ekle
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {formAcik && (
        <RaporForm
          mevcutRapor={duzenlenecek}
          kullanilanHaftalar={kullanilanHaftalar}
          onKaydet={handleKaydet}
          onIptal={() => { setFormAcik(false); setDuzenlenecek(undefined); }}
          yukleniyor={islemYapiliyor}
        />
      )}

      {!loading && (raporlar.length > 0 || gorevler.length > 0) && (
        <IlerlemeGrafigi raporlar={raporlar} gorevler={gorevler} />
      )}

      {loading ? (
        <div className="loading-state">
          <div className="loading-spinner" />
          <p>Raporlar yükleniyor…</p>
        </div>
      ) : raporlar.length === 0 && !formAcik ? (
        <div className="empty-state aptys-card">
          <div className="empty-state-icon">—</div>
          <h3>Henüz rapor eklenmedi</h3>
          <p>Her hafta çalışmalarınızı kaydedin, danışmanınız ilerlemenizi takip edebilsin.</p>
          <button
            className="aptys-btn aptys-btn-primary"
            onClick={() => setFormAcik(true)}
          >
            İlk Raporumu Ekle
          </button>
        </div>
      ) : (
        <div className="rapor-zaman-cizelgesi">
          {raporlar.map(r => (
            <div key={r.id} className={`rapor-karti aptys-card ${r.tamamlandi ? 'rapor-karti--tamamlandi' : ''}`}>
              <div className="rapor-karti-sol">
                <div className="hafta-rozeti">
                  <span className="hafta-no">{r.haftaNo}</span>
                  <span className="hafta-etiket">Hafta</span>
                </div>
                <div className="zaman-cizgisi-hat" />
              </div>
              <div className="rapor-karti-icerik">
                <div className="rapor-karti-header">
                  <div>
                    <h3>{r.baslik}</h3>
                    <p className="rapor-tarih">{formatTarih(r.raporTarihi)}</p>
                  </div>
                  <div className="rapor-karti-sag">
                    <span className={`status-badge ${r.tamamlandi ? 'badge--onaylandi' : 'badge--beklemede'}`}>
                      {r.tamamlandi ? 'Tamamlandı' : 'Devam Ediyor'}
                    </span>
                    <div className="rapor-aksiyonlar">
                      <button
                        className="aksiyon-btn aksiyon-btn--duzenle"
                        onClick={() => { setDuzenlenecek(r); setFormAcik(true); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                        title="Düzenle"
                      >Düzenle</button>
                      <button
                        className="aksiyon-btn aksiyon-btn--sil"
                        onClick={() => setSilOnay(r.id)}
                        title="Sil"
                      >Sil</button>
                    </div>
                  </div>
                </div>
                <p className="rapor-icerik-metin">{r.icerik}</p>

                {/* Danışman geri bildirimi */}
                {bildirimleriMap.has(r.id) && (() => {
                  const gb = bildirimleriMap.get(r.id)!;
                  return (
                    <div className="ogrenci-gb-kutu">
                      <div className="ogrenci-gb-ust">
                        <span className="ogrenci-gb-etiket">Danışman Değerlendirmesi</span>
                        <span className={`gb-durum-rozeti ${durumRengi(gb.durum)}`}>{gb.durumMetni}</span>
                      </div>
                      {gb.not && <p className="ogrenci-gb-not">{gb.not}</p>}
                      <span className="ogrenci-gb-tarih">
                        {gb.danismanAdi} · {new Date(gb.guncellemeTarihi ?? gb.olusturulmaTarihi).toLocaleDateString('tr-TR', { day: '2-digit', month: 'long', year: 'numeric' })}
                      </span>
                    </div>
                  );
                })()}
              </div>
            </div>
          ))}
        </div>
      )}

      {silOnay !== null && (
        <div className="modal-overlay" onClick={() => setSilOnay(null)}>
          <div className="modal-box aptys-card" onClick={e => e.stopPropagation()}>
            <h3>Raporu Sil</h3>
            <p>Bu raporu silmek istediğinize emin misiniz? Bu işlem geri alınamaz.</p>
            <div className="modal-actions">
              <button className="aptys-btn aptys-btn-secondary" onClick={() => setSilOnay(null)}>
                İptal
              </button>
              <button
                className="aptys-btn aptys-btn-danger"
                onClick={() => handleSil(silOnay)}
                disabled={islemYapiliyor}
              >
                Sil
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RaporlarPage;
