import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ganttApi, GorevDurumu } from '../../services/ganttApi';
import type { GorevYanitDto } from '../../services/ganttApi';

const TOPLAM_HAFTA = 16;
const HAFTALAR = Array.from({ length: TOPLAM_HAFTA }, (_, i) => i + 1);

const DURUM_RENK: Record<GorevDurumu, string> = {
  [GorevDurumu.Planlanmis]: 'gantt-bar-planlanmis',
  [GorevDurumu.DevamEdiyor]: 'gantt-bar-devam',
  [GorevDurumu.Tamamlandi]: 'gantt-bar-tamamlandi',
};

export default function OgrenciGanttPage() {
  const { ogrenciId } = useParams<{ ogrenciId: string }>();
  const navigate = useNavigate();
  const [gorevler, setGorevler] = useState<GorevYanitDto[]>([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState<string | null>(null);

  const yukle = useCallback(async () => {
    if (!ogrenciId) return;
    try {
      setYukleniyor(true);
      const res = await ganttApi.getOgrenciGorevler(ogrenciId);
      const sirali = [...res.data].sort((a, b) => a.sira - b.sira || a.baslangicHaftasi - b.baslangicHaftasi);
      setGorevler(sirali);
    } catch {
      setHata('Gantt planı yüklenirken hata oluştu.');
    } finally {
      setYukleniyor(false);
    }
  }, [ogrenciId]);

  useEffect(() => { yukle(); }, [yukle]);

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
          <button className="btn-geri" onClick={() => navigate(-1)}>← Geri</button>
          <h1 className="gantt-title">Öğrenci Proje Zaman Planı</h1>
          {gorevler.length > 0 && (
            <p className="gantt-subtitle">{gorevler[0].projeAdi}</p>
          )}
        </div>
      </div>

      {hata && <div className="alert alert-error">{hata}</div>}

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

      {gorevler.length > 0 && (
        <div className="genel-ilerleme">
          <div className="ilerleme-baslik">
            <span>Proje İlerleme Durumu</span>
            <span className="ilerleme-yuzde">%{tamamlanmaYuzdesi}</span>
          </div>
          <div className="ilerleme-bar-bg">
            <div className="ilerleme-bar-fill" style={{ width: `${tamamlanmaYuzdesi}%` }} />
          </div>
        </div>
      )}

      {gorevler.length === 0 ? (
        <div className="gantt-bos">
          <div className="bos-ikon">📋</div>
          <h3>Öğrenci henüz görev eklememiş</h3>
          <p>Öğrencinin proje planı oluşturması bekleniyor.</p>
        </div>
      ) : (
        <div className="gantt-wrapper">
          <div className="gantt-container">
            <div className="gantt-header-row">
              <div className="gantt-task-col-header">Görev</div>
              <div className="gantt-chart-col-header">
                {HAFTALAR.map(h => (
                  <div key={h} className="gantt-hafta-baslik">H{h}</div>
                ))}
              </div>
              <div className="gantt-action-col-header">Durum</div>
            </div>

            {gorevler.map(gorev => (
              <div key={gorev.id} className="gantt-row">
                <div className="gantt-task-col">
                  <div className="gantt-task-name">{gorev.baslik}</div>
                  {gorev.aciklama && (
                    <div className="gantt-task-desc">{gorev.aciklama}</div>
                  )}
                </div>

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

                <div className="gantt-action-col">
                  <span className={`badge-durum badge-durum-${gorev.durum}`}>
                    {gorev.durumMetni}
                  </span>
                </div>
              </div>
            ))}
          </div>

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
    </div>
  );
}
