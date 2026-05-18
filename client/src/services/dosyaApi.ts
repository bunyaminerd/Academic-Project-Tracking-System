import api from './api';

export interface DosyaYanitDto {
  id: number;
  orijinalAd: string;
  dosyaBoyutu: number;
  dosyaTuru: string;
  haftaNo: number | null;
  yuklemeTarihi: string;
  ogrenciId: string;
  ogrenciAdi: string;
  basvuruId: number;
  projeAdi: string;
}

export function dosyaBoyutunuFormatla(bayt: number): string {
  if (bayt < 1024) return `${bayt} B`;
  if (bayt < 1024 * 1024) return `${(bayt / 1024).toFixed(1)} KB`;
  return `${(bayt / (1024 * 1024)).toFixed(1)} MB`;
}

export function dosyaIkonuGetir(_dosyaTuru: string, orijinalAd: string): string {
  const uzanti = orijinalAd.split('.').pop()?.toLowerCase() ?? '';
  if (uzanti === 'pdf') return 'PDF';
  if (['doc', 'docx'].includes(uzanti)) return 'DOC';
  if (['xls', 'xlsx'].includes(uzanti)) return 'XLS';
  if (['ppt', 'pptx'].includes(uzanti)) return 'PPT';
  if (['zip', 'rar'].includes(uzanti)) return 'ZIP';
  if (['png', 'jpg', 'jpeg'].includes(uzanti)) return 'IMG';
  if (uzanti === 'txt') return 'TXT';
  return 'FILE';
}

export const dosyaApi = {
  yukle: (dosya: File, haftaNo?: number | null) => {
    const form = new FormData();
    form.append('dosya', dosya);
    if (haftaNo != null) form.append('haftaNo', String(haftaNo));
    return api.post<DosyaYanitDto>('/dosyalar/yukle', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  benimkiler: () =>
    api.get<DosyaYanitDto[]>('/dosyalar/benimkiler'),

  sil: (id: number) =>
    api.delete(`/dosyalar/${id}`),

  indirUrl: (id: number) =>
    `${api.defaults.baseURL}/dosyalar/${id}/indir`,

  ogrenciDosyalari: (ogrenciId: string) =>
    api.get<DosyaYanitDto[]>(`/dosyalar/ogrenci/${ogrenciId}`),
};
