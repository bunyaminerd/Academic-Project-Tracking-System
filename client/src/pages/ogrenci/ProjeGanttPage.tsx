import { useState, useEffect, useCallback } from 'react';
import { ganttApi, GorevDurumu } from '../../services/ganttApi';
import type { GorevYanitDto, GorevOlusturDto, GorevGuncelleDto } from '../../services/ganttApi';
import Icon from '../../components/Icon';

const TOPLAM_HAFTA = 16;
const HAFTALAR = Array.from({ length: TOPLAM_HAFTA }, (_, i) => i + 1);

const DURUM_RENK: Record<GorevDurumu, string> = {
  [GorevDurumu.Planlanmis]: 'gantt-bar-planlanmis',
  [GorevDurumu.DevamEdiyor]: 'gantt-bar-devam',
  [GorevDurumu.Tamamlandi]: 'gantt-bar-tamamlandi',
};

const BOSH_FORM: GorevOlusturDto = {
  baslik: '',
  aciklama: '',
  baslangicHaftasi: 1,
  bitisHaftasi: 2,
  sira: 1,
};

export default function ProjeGanttPage() {
  const [gorevler, setGorevler] = useState<GorevYanitDto[]>([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState<string | null>(null);
  const [basariMesaji, setBasariMesaji] = useState<string | null>(null);

  const [modalAcik, setModalAcik] = useState(false);
  const [duzenleGorev, setDuzenleGorev] = useState<GorevYanitDto | null>(null);
  const [form, setForm] = useState<GorevOlusturDto>(BOSH_FORM);
  const [formGonderiyor, setFormGonderiyor] = useState(false);
  const [formHata, setFormHata] = useState<string | null>(null);

  const gorevleriyiYukle = useCallback(async () => {
    try {
      setYukleniyor(true);
      const res = await ganttApi.getGorevler();
      const sirali = [...res.data].sort((a, b) => a.sira - b.sira || a.baslangicHaftasi - b.baslangicHaftasi);
      setGorevler(sirali);
    } catch {
      setHata('Görevler yüklenirken bir hata oluştu.');
    } finally {
      setYukleniyor(false);
    }
  }, []);

  useEffect(() => {
    gorevleriyiYukle();
  }, [gorevleriyiYukle]);

  const modalAc = (gorev?: GorevYanitDto) => {
    if (gorev) {
      setDuzenleGorev(gorev);
      setForm({
        baslik: gorev.baslik,
        aciklama: gorev.aciklama ?? '',
        baslangicHaftasi: gorev.baslangicHaftasi,
        bitisHaftasi: gorev.bitisHaftasi,
        sira: gorev.sira,
      });
    } else {
      setDuzenleGorev(null);
      setForm({ ...BOSH_FORM, sira: gorevler.length + 1 });
    }
    setFormHata(null);
    setModalAcik(true);
  };

  const modalKapat = () => {
    setModalAcik(false);
    setDuzenleGorev(null);
    setFormHata(null);
  };

  const handleKaydet = async () => {
    if (!form.baslik.trim()) { setFormHata('Görev başlığı zorunludur.'); return; }
    if (form.bitisHaftasi < form.baslangicHaftasi) { setFormHata('Bitiş haftası başlangıç haftasından önce olamaz.'); return; }

    setFormGonderiyor(true);
    setFormHata(null);
    try {
      if (duzenleGorev) {
        const guncelleDto: GorevGuncelleDto = {
          ...form,
          durum: duzenleGorev.durum,
        };
        await ganttApi.guncelle(duzenleGorev.id, guncelleDto);
        setBasariMesaji('Görev güncellendi.');
      } else {
        await ganttApi.olustur(form);
        setBasariMesaji('Görev oluşturuldu.');
      }
      await gorevleriyiYukle();
      modalKapat();
      setTimeout(() => setBasariMesaji(null), 3000);
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } };
      setFormHata(axiosErr?.response?.data?.message ?? 'Bir hata oluştu.');
    } finally {
      setFormGonderiyor(false);
    }
  };

  const handleDurumDegistir = async (gorev: GorevYanitDto, yeniDurum: GorevDurumu) => {
    try {
      await ganttApi.guncelle(gorev.id, {
        baslik: gorev.baslik,
        aciklama: gorev.aciklama,
        baslangicHaftasi: gorev.baslangicHaftasi,
        bitisHaftasi: gorev.bitisHaftasi,
        durum: yeniDurum,
        sira: gorev.sira,
      });
      await gorevleriyiYukle();
    } catch {
      setHata('Durum güncellenirken hata oluştu.');
    }
  };

  const handleSil = async (id: number) => {
    if (!confirm('Bu görevi silmek istediğinize emin misiniz?')) return;
    try {
      await ganttApi.sil(id);
      setGorevler(prev => prev.filter(g => g.id !== id));
      setBasariMesaji('Görev silindi.');
      setTimeout(() => setBasariMesaji(null), 3000);
    } catch {
      setHata('Görev silinirken hata oluştu.');
    }
  };

  const tamamlananSayisi = gorevler.filter(g => g.durum === GorevDurumu.Tamamlandi).length;
  const devamEdenSayisi = gorevler.filter(g => g.durum === GorevDurumu.DevamEdiyor).length;
  const tamamlanmaYuzdesi = gorevler.length > 0 ? Math.round((tamamlananSayisi / gorevler.length) * 100) : 0;

  if (yukleniyor) return (
    <div className="loading-container">
      <div className="loading-spinner"></div>
      <p>Gantt planı yükleniyor...</p>
    </div>
  );

  return (
    <div className="gantt-page">
      <div className="gantt-header">
        <div>
          <h1 className="gantt-title">Proje Zaman Planı</h1>
          {gorevler.length > 0 && (
            <p className="gantt-subtitle">
              {gorevler[0].projeAdi}
            </p>
          )}
        </div>
        <button className="btn btn-primary" onClick={() => modalAc()}>
          + Görev Ekle
        </button>
      </div>

      {hata && <div className="alert alert-error">{hata}</div>}
      {basariMesaji && <div className="alert alert-success">{basariMesaji}</div>}

      {/* İstatistik kartları */}
      <div className="gantt-stats">
        <div className="gantt-stat-card">
          <span className="stat-number">{gorevler.length}</span>
          <span className="stat-label">Toplam Görev</span>
        </div>
        <div className="gantt-stat-card stat-devam">
          <span className="stat-number">{devamEdenSayisi}</span>
          <span className="stat-label">Devam Ediyor</span>
        </div>
        <div className="gantt-stat-card stat-tamamlandi">
          <span className="stat-number">{tamamlananSayisi}</span>
          <span className="stat-label">Tamamlandı</span>
        </div>
        <div className="gantt-stat-card stat-yuzde">
          <span className="stat-number">%{tamamlanmaYuzdesi}</span>
          <span className="stat-label">Genel İlerleme</span>
        </div>
      </div>

      {/* İlerleme çubuğu */}
      {gorevler.length > 0 && (
        <div className="genel-ilerleme">
          <div className="ilerleme-baslik">
            <span>Proje İlerleme Durumu</span>
            <span className="ilerleme-yuzde">%{tamamlanmaYuzdesi}</span>
          </div>
          <div className="ilerleme-bar-bg">
            <div
              className="ilerleme-bar-fill"
              style={{ width: `${tamamlanmaYuzdesi}%` }}
            />
          </div>
        </div>
      )}

      {gorevler.length === 0 ? (
        <div className="gantt-bos">
          <div className="bos-ikon"><Icon name="clipboard" /></div>
          <h3>Henüz görev eklenmedi</h3>
          <p>Projenizin zaman planını oluşturmak için görevler ekleyin.</p>
          <button className="btn btn-primary" onClick={() => modalAc()}>
            İlk Görevi Ekle
          </button>
        </div>
      ) : (
        <div className="gantt-wrapper">
          {/* Görev listesi + Gantt çubuğu */}
          <div className="gantt-container">
            {/* Başlık satırı */}
            <div className="gantt-header-row">
              <div className="gantt-task-col-header">Görev</div>
              <div className="gantt-chart-col-header">
                {HAFTALAR.map(h => (
                  <div key={h} className="gantt-hafta-baslik">H{h}</div>
                ))}
              </div>
              <div className="gantt-action-col-header">Durum</div>
            </div>

            {/* Görev satırları */}
            {gorevler.map(gorev => (
              <div key={gorev.id} className="gantt-row">
                {/* Görev adı */}
                <div className="gantt-task-col">
                  <div className="gantt-task-name">{gorev.baslik}</div>
                  {gorev.aciklama && (
                    <div className="gantt-task-desc">{gorev.aciklama}</div>
                  )}
                  <div className="gantt-task-actions">
                    <button
                      className="btn-icon btn-edit"
                      onClick={() => modalAc(gorev)}
                    >Düzenle</button>
                    <button
                      className="btn-icon btn-delete"
                      onClick={() => handleSil(gorev.id)}
                    >Sil</button>
                  </div>
                </div>

                {/* Gantt çubuğu */}
                <div className="gantt-chart-col">
                  {HAFTALAR.map(h => {
                    const aktif = h >= gorev.baslangicHaftasi && h <= gorev.bitisHaftasi;
                    const ilk = h === gorev.baslangicHaftasi;
                    const son = h === gorev.bitisHaftasi;
                    return (
                      <div
                        key={h}
                        className={[
                          'gantt-cell',
                          aktif ? `gantt-bar ${DURUM_RENK[gorev.durum]}` : 'gantt-cell-bos',
                          ilk ? 'gantt-bar-ilk' : '',
                          son ? 'gantt-bar-son' : '',
                        ].filter(Boolean).join(' ')}
                      />
                    );
                  })}
                </div>

                {/* Durum kontrolü */}
                <div className="gantt-action-col">
                  <select
                    className={`durum-select durum-select-${gorev.durum}`}
                    value={gorev.durum}
                    onChange={e => handleDurumDegistir(gorev, Number(e.target.value) as GorevDurumu)}
                  >
                    <option value={GorevDurumu.Planlanmis}>Planlandı</option>
                    <option value={GorevDurumu.DevamEdiyor}>Devam Ediyor</option>
                    <option value={GorevDurumu.Tamamlandi}>Tamamlandı</option>
                  </select>
                </div>
              </div>
            ))}
          </div>

          {/* Renk açıklaması */}
          <div className="gantt-legend">
            <div className="legend-item">
              <span className="legend-renk legend-planlanmis"></span>Planlandı
            </div>
            <div className="legend-item">
              <span className="legend-renk legend-devam"></span>Devam Ediyor
            </div>
            <div className="legend-item">
              <span className="legend-renk legend-tamamlandi"></span>Tamamlandı
            </div>
          </div>
        </div>
      )}

      {/* Görev ekleme/düzenleme modalı */}
      {modalAcik && (
        <div className="modal-overlay" onClick={modalKapat}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{duzenleGorev ? 'Görevi Düzenle' : 'Yeni Görev Ekle'}</h2>
              <button className="modal-kapat" onClick={modalKapat}>×</button>
            </div>
            <div className="modal-body">
              {formHata && <div className="alert alert-error">{formHata}</div>}

              <div className="form-group">
                <label>Görev Başlığı *</label>
                <input
                  type="text"
                  className="form-input"
                  value={form.baslik}
                  onChange={e => setForm(f => ({ ...f, baslik: e.target.value }))}
                  placeholder="ör: Literatür Taraması"
                  maxLength={200}
                />
              </div>

              <div className="form-group">
                <label>Açıklama</label>
                <textarea
                  className="form-input"
                  rows={2}
                  value={form.aciklama}
                  onChange={e => setForm(f => ({ ...f, aciklama: e.target.value }))}
                  placeholder="İsteğe bağlı açıklama..."
                />
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label>Başlangıç Haftası</label>
                  <select
                    className="form-input"
                    value={form.baslangicHaftasi}
                    onChange={e => setForm(f => ({ ...f, baslangicHaftasi: Number(e.target.value) }))}
                  >
                    {HAFTALAR.map(h => <option key={h} value={h}>Hafta {h}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Bitiş Haftası</label>
                  <select
                    className="form-input"
                    value={form.bitisHaftasi}
                    onChange={e => setForm(f => ({ ...f, bitisHaftasi: Number(e.target.value) }))}
                  >
                    {HAFTALAR.map(h => <option key={h} value={h}>Hafta {h}</option>)}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Sıra No</label>
                <input
                  type="number"
                  className="form-input"
                  value={form.sira}
                  min={1}
                  onChange={e => setForm(f => ({ ...f, sira: Number(e.target.value) }))}
                />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={modalKapat}>İptal</button>
              <button
                className="btn btn-primary"
                onClick={handleKaydet}
                disabled={formGonderiyor}
              >
                {formGonderiyor ? 'Kaydediliyor...' : (duzenleGorev ? 'Güncelle' : 'Ekle')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
