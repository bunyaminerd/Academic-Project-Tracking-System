import { useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { mesajApi, type MesajKisiDto, type MesajYanitDto } from '../services/mesajApi';

const MesajlarPage = () => {
  const userId = useContext(AuthContext)?.user?.sub ?? '';
  const [kisiler, setKisiler] = useState<MesajKisiDto[]>([]);
  const [gelenKutusu, setGelenKutusu] = useState<MesajYanitDto[]>([]);
  const [gonderilenKutusu, setGonderilenKutusu] = useState<MesajYanitDto[]>([]);
  const [geriDonusumKutusu, setGeriDonusumKutusu] = useState<MesajYanitDto[]>([]);
  const [aktifKutu, setAktifKutu] = useState<'gelen' | 'gonderilen' | 'geriDonusum'>('gelen');
  const [seciliMesajId, setSeciliMesajId] = useState<number | null>(null);
  const [yeniMesajAcik, setYeniMesajAcik] = useState(false);
  const [hedefKullaniciId, setHedefKullaniciId] = useState('');
  const [yeniMesajKonu, setYeniMesajKonu] = useState('');
  const [yeniMesajIcerik, setYeniMesajIcerik] = useState('');
  const [yukleniyor, setYukleniyor] = useState(true);
  const [gonderiliyor, setGonderiliyor] = useState(false);
  const [hata, setHata] = useState('');

  const aktifListe = aktifKutu === 'gelen'
    ? gelenKutusu
    : aktifKutu === 'gonderilen'
      ? gonderilenKutusu
      : geriDonusumKutusu;
  const seciliMesaj = useMemo(
    () => aktifListe.find(m => m.id === seciliMesajId) ?? null,
    [aktifListe, seciliMesajId]
  );

  const verileriYukle = useCallback(async () => {
    const [kisilerRes, gelenRes, gonderilenRes, geriDonusumRes] = await Promise.all([
      mesajApi.kisileriGetir(),
      mesajApi.gelenKutusuGetir(),
      mesajApi.gonderilenKutusuGetir(),
      mesajApi.geriDonusumKutusuGetir(),
    ]);

    setKisiler(kisilerRes.data);
    setGelenKutusu(gelenRes.data);
    setGonderilenKutusu(gonderilenRes.data);
    setGeriDonusumKutusu(geriDonusumRes.data);

    if (kisilerRes.data.length > 0 && !hedefKullaniciId) {
      setHedefKullaniciId(kisilerRes.data[0].kullaniciId);
    }
  }, [hedefKullaniciId]);

  useEffect(() => {
    let aktif = true;
    const yukle = async () => {
      setYukleniyor(true);
      setHata('');
      try {
        await verileriYukle();
      } catch {
        if (aktif) setHata('Mesaj kişileri yüklenirken bir hata oluştu.');
      } finally {
        if (aktif) setYukleniyor(false);
      }
    };
    yukle();
    return () => { aktif = false; };
  }, [verileriYukle]);

  const mesajSec = async (mesaj: MesajYanitDto) => {
    setSeciliMesajId(mesaj.id);
    if (aktifKutu !== 'gelen' || mesaj.okundu) return;

    try {
      await mesajApi.mesajiOkunduYap(mesaj.id);
      setGelenKutusu(prev => prev.map(m => (m.id === mesaj.id ? { ...m, okundu: true } : m)));
      setKisiler(prev => prev.map(k =>
        k.kullaniciId === mesaj.gonderenId && k.okunmamisSayisi > 0
          ? { ...k, okunmamisSayisi: k.okunmamisSayisi - 1 }
          : k
      ));
    } catch {
      // sessiz
    }
  };

  const yeniMesajGonder = async () => {
    if (!hedefKullaniciId || !yeniMesajKonu.trim() || !yeniMesajIcerik.trim()) return;
    setGonderiliyor(true);
    setHata('');
    try {
      await mesajApi.gonder({
        aliciId: hedefKullaniciId,
        konu: yeniMesajKonu.trim(),
        icerik: yeniMesajIcerik.trim(),
      });
      setYeniMesajKonu('');
      setYeniMesajIcerik('');
      setYeniMesajAcik(false);
      await verileriYukle();
      setAktifKutu('gonderilen');
    } catch {
      setHata('Mesaj gönderilirken bir hata oluştu.');
    } finally {
      setGonderiliyor(false);
    }
  };

  const seciliMesajiSil = async () => {
    if (!seciliMesaj) return;
    try {
      await mesajApi.mesajiSil(seciliMesaj.id);
      setSeciliMesajId(null);
      await verileriYukle();
    } catch {
      setHata('Mesaj silinirken bir hata oluştu.');
    }
  };

  const seciliMesajiGeriYukle = async () => {
    if (!seciliMesaj) return;
    try {
      await mesajApi.mesajiGeriYukle(seciliMesaj.id);
      setSeciliMesajId(null);
      await verileriYukle();
      setAktifKutu('gelen');
    } catch {
      setHata('Mesaj geri yüklenirken bir hata oluştu.');
    }
  };

  return (
    <div className="page-container mesajlar-page-container">
      <div className="page-header">
        <h1>Mesajlar</h1>
        <p className="page-subtitle">
          Mail kutusu yapısında gelen ve gönderilen mesajlarınızı yönetin.
        </p>
      </div>

      {hata && <div className="alert alert--error">{hata}</div>}

      {yukleniyor ? (
        <div className="loading-state">
          <div className="loading-spinner" />
          <p>Mesajlar yükleniyor…</p>
        </div>
      ) : kisiler.length === 0 ? (
        <div className="aptys-card empty-state">
          <div className="empty-state-icon">—</div>
          <h3>Mesajlaşılacak kişi bulunamadı</h3>
          <p>Mesajlaşma için onaylanmış danışman-öğrenci ilişkisi olmalıdır.</p>
        </div>
      ) : (
        <div className="aptys-card mesaj-mail-layout">
          <aside className="mesaj-mail-sidebar">
            <button
              className="aptys-btn aptys-btn-primary"
              onClick={() => setYeniMesajAcik(true)}
            >
              + Yeni Mesaj
            </button>
            <button
              className={`mesaj-mail-folder ${aktifKutu === 'gelen' ? 'mesaj-mail-folder--aktif' : ''}`}
              onClick={() => { setAktifKutu('gelen'); setSeciliMesajId(null); }}
            >
              Gelen Kutusu
            </button>
            <button
              className={`mesaj-mail-folder ${aktifKutu === 'gonderilen' ? 'mesaj-mail-folder--aktif' : ''}`}
              onClick={() => { setAktifKutu('gonderilen'); setSeciliMesajId(null); }}
            >
              Gönderilenler
            </button>
            <button
              className={`mesaj-mail-folder ${aktifKutu === 'geriDonusum' ? 'mesaj-mail-folder--aktif' : ''}`}
              onClick={() => { setAktifKutu('geriDonusum'); setSeciliMesajId(null); }}
            >
              Geri Dönüşüm
            </button>
            <button className="mesaj-mail-refresh" onClick={() => verileriYukle()}>
              Yenile
            </button>
          </aside>

          <section className="mesaj-mail-list">
            {aktifListe.length === 0 ? (
              <p className="dashboard-muted-text">Bu kutuda mesaj bulunmuyor.</p>
            ) : (
              aktifListe.map(m => {
                const karsiTaraf = aktifKutu === 'gelen'
                  ? m.gonderenAdi
                  : aktifKutu === 'gonderilen'
                    ? m.aliciAdi
                    : (m.gonderenId === userId ? m.aliciAdi : m.gonderenAdi);
                return (
                  <button
                    key={m.id}
                    className={`mesaj-mail-item ${m.id === seciliMesajId ? 'mesaj-mail-item--aktif' : ''}`}
                    onClick={() => mesajSec(m)}
                  >
                    <div className="mesaj-mail-item-head">
                      <strong>{karsiTaraf}</strong>
                      <span>{new Date(m.olusturulmaTarihi).toLocaleString('tr-TR')}</span>
                    </div>
                    <strong className="mesaj-mail-item-konu">{m.konu}</strong>
                    <p>{m.icerik}</p>
                    {aktifKutu === 'gelen' && !m.okundu && <em>Okunmadı</em>}
                    {aktifKutu === 'geriDonusum' && <em>3 gün içinde geri yüklenebilir</em>}
                  </button>
                );
              })
            )}
          </section>

          <section className="mesaj-mail-detail">
            {yeniMesajAcik ? (
              <div className="mesaj-mail-compose">
                <h3>Yeni Mesaj</h3>
                <div className="form-group">
                  <label>Alıcı</label>
                  <select
                    className="aptys-input aptys-select"
                    value={hedefKullaniciId}
                    onChange={(e) => setHedefKullaniciId(e.target.value)}
                  >
                    {kisiler.map(k => (
                      <option key={k.kullaniciId} value={k.kullaniciId}>
                        {k.adSoyad} ({k.projeAdi})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Konu</label>
                  <input
                    type="text"
                    className="aptys-input"
                    value={yeniMesajKonu}
                    onChange={(e) => setYeniMesajKonu(e.target.value)}
                    maxLength={200}
                  />
                </div>
                <div className="form-group">
                  <label>Mesaj</label>
                  <textarea
                    className="aptys-input aptys-textarea"
                    rows={8}
                    value={yeniMesajIcerik}
                    onChange={(e) => setYeniMesajIcerik(e.target.value)}
                    maxLength={2000}
                  />
                </div>
                <div className="form-actions">
                  <button className="aptys-btn aptys-btn-secondary" onClick={() => setYeniMesajAcik(false)}>
                    Vazgeç
                  </button>
                  <button
                    className="aptys-btn aptys-btn-primary"
                    onClick={yeniMesajGonder}
                    disabled={gonderiliyor || !hedefKullaniciId || !yeniMesajKonu.trim() || !yeniMesajIcerik.trim()}
                  >
                    {gonderiliyor ? 'Gönderiliyor…' : 'Gönder'}
                  </button>
                </div>
              </div>
            ) : seciliMesaj ? (
              <div>
                <div className="mesaj-mail-detail-head">
                  <strong>
                    {aktifKutu === 'gelen'
                      ? seciliMesaj.gonderenAdi
                      : aktifKutu === 'gonderilen'
                        ? seciliMesaj.aliciAdi
                        : (seciliMesaj.gonderenId === userId ? seciliMesaj.aliciAdi : seciliMesaj.gonderenAdi)}
                  </strong>
                  <span>{new Date(seciliMesaj.olusturulmaTarihi).toLocaleString('tr-TR')}</span>
                </div>
                <h3 className="mesaj-mail-detail-konu">{seciliMesaj.konu}</h3>
                <p className="mesaj-mail-detail-body">{seciliMesaj.icerik}</p>
                <div className="mesaj-mail-detail-actions">
                  {aktifKutu === 'geriDonusum' ? (
                    <button className="aptys-btn aptys-btn-primary aptys-btn-sm" onClick={seciliMesajiGeriYukle}>
                      Geri Yükle
                    </button>
                  ) : (
                    <button className="aptys-btn aptys-btn-danger aptys-btn-sm" onClick={seciliMesajiSil}>
                      Sil
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <p className="dashboard-muted-text">Detay görmek için bir mesaj seçin.</p>
            )}
          </section>
        </div>
      )}
    </div>
  );
};

export default MesajlarPage;
