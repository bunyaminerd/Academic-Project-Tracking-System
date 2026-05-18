import { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { raporApi } from '../../services/raporApi';
import type { RaporYanitDto } from '../../services/raporApi';
import { raporTalebiApi } from '../../services/raporTalebiApi';
import type { TalepYanitDto } from '../../services/raporTalebiApi';
import {
  geriBildirimApi,
  GeriBildirimDurumu,
  durumRengi,
} from '../../services/geriBildirimApi';
import type { GeriBildirimYanitDto } from '../../services/geriBildirimApi';

const HAFTALAR = Array.from({ length: 16 }, (_, i) => i + 1);

const formatTarih = (iso: string) =>
  new Date(iso).toLocaleDateString('tr-TR', { day: '2-digit', month: 'long', year: 'numeric' });

const DURUM_SECENEKLERI = [
  { deger: GeriBildirimDurumu.Yeterli,        etiket: 'Yeterli' },
  { deger: GeriBildirimDurumu.Eksik,          etiket: 'Eksik' },
  { deger: GeriBildirimDurumu.RevizeEdilmeli, etiket: 'Revize Edilmeli' },
];

export default function OgrenciRaporlariPage() {
  const { ogrenciId } = useParams<{ ogrenciId: string }>();

  const [raporlar, setRaporlar]   = useState<RaporYanitDto[]>([]);
  const [talepler, setTalepler]   = useState<TalepYanitDto[]>([]);
  const [bildirimleriMap, setBildirimleriMap] = useState<Map<number, GeriBildirimYanitDto>>(new Map());
  const [secilen, setSecilen]     = useState<RaporYanitDto | null>(null);
  const [loading, setLoading]     = useState(true);
  const [hata, setHata]           = useState('');

  // Rapor talep formu
  const [haftaNo, setHaftaNo]       = useState('');
  const [mesaj, setMesaj]           = useState('');
  const [gonderiyor, setGonderiyor] = useState(false);
  const [talepHata, setTalepHata]   = useState('');
  const [talepOk, setTalepOk]       = useState('');

  // Geri bildirim formu
  const [gbNot, setGbNot]           = useState('');
  const [gbDurum, setGbDurum]       = useState<GeriBildirimDurumu>(GeriBildirimDurumu.Yeterli);
  const [gbKaydediyor, setGbKaydediyor] = useState(false);
  const [gbHata, setGbHata]         = useState('');
  const [gbOk, setGbOk]             = useState('');

  const yukleRaporlar = useCallback(async () => {
    if (!ogrenciId) return;
    setLoading(true);
    setHata('');
    try {
      const [raporRes, bildirimRes] = await Promise.all([
        raporApi.ogrenciRaporlariniGetir(ogrenciId),
        geriBildirimApi.ogrenciBildirimleri(ogrenciId),
      ]);
      setRaporlar(raporRes.data);
      const map = new Map<number, GeriBildirimYanitDto>();
      bildirimRes.data.forEach(b => map.set(b.raporId, b));
      setBildirimleriMap(map);
      if (raporRes.data.length > 0) setSecilen(raporRes.data[raporRes.data.length - 1]);
    } catch {
      setHata('Veriler yüklenirken hata oluştu.');
    } finally {
      setLoading(false);
    }
  }, [ogrenciId]);

  const yukleTalepler = useCallback(async () => {
    if (!ogrenciId) return;
    try {
      const res = await raporTalebiApi.ogrenciTalepleri(ogrenciId);
      setTalepler(res.data);
    } catch { /* talepler yüklenemese sayfa çalışmaya devam eder */ }
  }, [ogrenciId]);

  useEffect(() => {
    yukleRaporlar();
    yukleTalepler();
  }, [yukleRaporlar, yukleTalepler]);

  // Rapor seçilince geri bildirim formunu doldur
  useEffect(() => {
    if (!secilen) return;
    const mevcut = bildirimleriMap.get(secilen.id);
    if (mevcut) {
      setGbNot(mevcut.not);
      setGbDurum(mevcut.durum);
    } else {
      setGbNot('');
      setGbDurum(GeriBildirimDurumu.Yeterli);
    }
    setGbHata('');
    setGbOk('');
  }, [secilen, bildirimleriMap]);

  const handleTalepGonder = async () => {
    if (!ogrenciId) return;
    setGonderiyor(true);
    setTalepHata('');
    setTalepOk('');
    try {
      await raporTalebiApi.olustur({
        ogrenciId,
        haftaNo: haftaNo ? Number(haftaNo) : undefined,
        mesaj: mesaj.trim() || undefined,
      });
      setTalepOk('Talep gönderildi.');
      setHaftaNo('');
      setMesaj('');
      yukleTalepler();
      setTimeout(() => setTalepOk(''), 3000);
    } catch (err: unknown) {
      const e = err as { response?: { data?: { message?: string } } };
      setTalepHata(e?.response?.data?.message ?? 'Talep gönderilemedi.');
    } finally {
      setGonderiyor(false);
    }
  };

  const handleGeriBildirimKaydet = async () => {
    if (!secilen || !ogrenciId) return;
    setGbKaydediyor(true);
    setGbHata('');
    setGbOk('');
    try {
      const res = await geriBildirimApi.olusturVeyaGuncelle({
        raporId: secilen.id,
        ogrenciId,
        not: gbNot,
        durum: gbDurum,
      });
      setBildirimleriMap(prev => new Map(prev).set(secilen.id, res.data));
      setGbOk('Geri bildirim kaydedildi.');
      setTimeout(() => setGbOk(''), 3000);
    } catch (err: unknown) {
      const e = err as { response?: { data?: { message?: string } } };
      setGbHata(e?.response?.data?.message ?? 'Kayıt sırasında hata oluştu.');
    } finally {
      setGbKaydediyor(false);
    }
  };

  const projeAdi   = raporlar[0]?.projeAdi ?? talepler[0]?.projeAdi ?? '';
  const ogrenciAdi = raporlar[0]?.ogrenciAdi ?? talepler[0]?.ogrenciAdi ?? '—';
  const bekleyen   = talepler.filter(t => t.durum === 0).length;
  const mevcutBildirim = secilen ? bildirimleriMap.get(secilen.id) : null;

  return (
    <div className="or-sayfa">
      <div className="or-baslik">
        <Link to="/dashboard/ogrencilerim" className="geri-link">← Geri</Link>
        <h1>{ogrenciAdi}</h1>
        {projeAdi && <p className="or-proje">{projeAdi}</p>}
      </div>

      {hata && <div className="alert alert--error">{hata}</div>}

      <div className="or-layout">
        {/* Sol: Rapor listesi + seçili rapor + geri bildirim formu */}
        <div className="or-sol">
          {loading ? (
            <div className="loading-state"><div className="loading-spinner" /></div>
          ) : raporlar.length === 0 ? (
            <div className="or-bos"><p>Bu öğrenci henüz rapor eklememiş.</p></div>
          ) : (
            <div className="or-icerik">
              {/* Hafta listesi */}
              <div className="or-hafta-listesi">
                {raporlar.map(r => (
                  <button
                    key={r.id}
                    onClick={() => setSecilen(r)}
                    className={`or-hafta-btn ${secilen?.id === r.id ? 'or-hafta-btn--aktif' : ''} ${r.tamamlandi ? 'or-hafta-btn--tamam' : ''}`}
                  >
                    <span>{r.haftaNo}. Hafta</span>
                    <div className="or-hafta-btn-ikonlar">
                      {bildirimleriMap.has(r.id) && (
                        <span
                          className={`or-hafta-gb-nokta ${durumRengi(bildirimleriMap.get(r.id)!.durum)}`}
                          title={bildirimleriMap.get(r.id)!.durumMetni}
                        />
                      )}
                      <span>{r.tamamlandi ? '✓' : '·'}</span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Seçili rapor detayı */}
              {secilen && (
                <div className="or-rapor-detay">
                  <div className="or-rapor-ust">
                    <div>
                      <h3>{secilen.baslik}</h3>
                      <span className="or-tarih">{formatTarih(secilen.raporTarihi)}</span>
                    </div>
                    <span className={`or-durum-badge ${secilen.tamamlandi ? 'or-durum--tamam' : 'or-durum--devam'}`}>
                      {secilen.tamamlandi ? 'Tamamlandı' : 'Devam ediyor'}
                    </span>
                  </div>
                  <p className="or-rapor-metin">{secilen.icerik}</p>

                  {/* ── Geri Bildirim Bölümü ── */}
                  <div className="gb-bolum">
                    <div className="gb-bolum-baslik">
                      <span className="gb-bolum-etiket">Geri Bildirim</span>
                      {mevcutBildirim && (
                        <span className={`gb-durum-rozeti ${durumRengi(mevcutBildirim.durum)}`}>
                          {mevcutBildirim.durumMetni}
                        </span>
                      )}
                    </div>

                    <div className="gb-form">
                      <div className="gb-durum-secenekler">
                        {DURUM_SECENEKLERI.map(s => (
                          <label
                            key={s.deger}
                            className={`gb-durum-chip ${gbDurum === s.deger ? 'gb-durum-chip--secili' : ''} gb-chip-${s.deger}`}
                          >
                            <input
                              type="radio"
                              name={`durum-${secilen.id}`}
                              value={s.deger}
                              checked={gbDurum === s.deger}
                              onChange={() => setGbDurum(s.deger)}
                              style={{ display: 'none' }}
                            />
                            {s.etiket}
                          </label>
                        ))}
                      </div>

                      <textarea
                        className="gb-not-alani"
                        rows={3}
                        placeholder="Öğrenciye geri bildirim notu yazın…"
                        value={gbNot}
                        onChange={e => setGbNot(e.target.value)}
                        maxLength={1000}
                      />

                      {gbHata && <p className="gb-mesaj gb-mesaj--hata">{gbHata}</p>}
                      {gbOk   && <p className="gb-mesaj gb-mesaj--ok">✓ {gbOk}</p>}

                      <div className="gb-form-alt">
                        {mevcutBildirim?.guncellemeTarihi && (
                          <span className="gb-son-guncelleme">
                            Son güncelleme: {formatTarih(mevcutBildirim.guncellemeTarihi)}
                          </span>
                        )}
                        {mevcutBildirim && !mevcutBildirim.guncellemeTarihi && (
                          <span className="gb-son-guncelleme">
                            Verildi: {formatTarih(mevcutBildirim.olusturulmaTarihi)}
                          </span>
                        )}
                        <button
                          className="aptys-btn aptys-btn-primary aptys-btn-sm"
                          onClick={handleGeriBildirimKaydet}
                          disabled={gbKaydediyor}
                        >
                          {gbKaydediyor ? 'Kaydediliyor…' : mevcutBildirim ? 'Güncelle' : 'Geri Bildirim Ver'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Sağ: Rapor talep formu */}
        <div className="or-sag">
          <div className="or-talep-form">
            <div className="or-talep-form-baslik">
              <h3>Rapor Talep Et</h3>
              {bekleyen > 0 && <span className="or-bekleyen">{bekleyen} bekliyor</span>}
            </div>

            {talepHata && <p className="or-form-hata">{talepHata}</p>}
            {talepOk   && <p className="or-form-ok">{talepOk}</p>}

            <label className="or-form-label">Hafta</label>
            <select className="or-form-input" value={haftaNo} onChange={e => setHaftaNo(e.target.value)}>
              <option value="">Genel talep</option>
              {HAFTALAR.map(h => <option key={h} value={h}>Hafta {h}</option>)}
            </select>

            <label className="or-form-label" style={{ marginTop: '0.875rem' }}>Mesaj</label>
            <textarea
              className="or-form-input or-form-textarea"
              rows={4}
              placeholder="Öğrenciye mesaj (isteğe bağlı)"
              value={mesaj}
              onChange={e => setMesaj(e.target.value)}
              maxLength={500}
            />

            <button
              className="or-talep-btn"
              onClick={handleTalepGonder}
              disabled={gonderiyor}
            >
              {gonderiyor ? 'Gönderiliyor…' : 'Talebi Gönder'}
            </button>
          </div>

          {talepler.length > 0 && (
            <div className="or-talep-gecmis">
              <h4>Son Talepler</h4>
              {talepler.slice(0, 6).map(t => (
                <div key={t.id} className="or-talep-satir">
                  <span className={`or-talep-renk ${t.durum === 0 ? 'or-talep-renk--bekle' : 'or-talep-renk--tamam'}`} />
                  <span className="or-talep-bilgi">
                    {t.haftaNo ? `Hafta ${t.haftaNo}` : 'Genel'}
                    {t.mesaj && ` — ${t.mesaj.slice(0, 28)}${t.mesaj.length > 28 ? '…' : ''}`}
                  </span>
                  <span className="or-talep-tarih">
                    {new Date(t.olusturulmaTarihi).toLocaleDateString('tr-TR', { day: '2-digit', month: 'short' })}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
