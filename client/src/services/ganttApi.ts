import api from './api';

export interface GorevYanitDto {
  id: number;
  baslik: string;
  aciklama?: string;
  baslangicHaftasi: number;
  bitisHaftasi: number;
  durum: GorevDurumu;
  durumMetni: string;
  sira: number;
  olusturulmaTarihi: string;
  guncellemeTarihi?: string;
  ogrenciId: string;
  basvuruId: number;
  projeAdi: string;
}

export const GorevDurumu = {
  Planlanmis: 0,
  DevamEdiyor: 1,
  Tamamlandi: 2,
} as const;
export type GorevDurumu = (typeof GorevDurumu)[keyof typeof GorevDurumu];

export interface GorevOlusturDto {
  baslik: string;
  aciklama?: string;
  baslangicHaftasi: number;
  bitisHaftasi: number;
  sira: number;
}

export interface GorevGuncelleDto {
  baslik: string;
  aciklama?: string;
  baslangicHaftasi: number;
  bitisHaftasi: number;
  durum: GorevDurumu;
  sira: number;
}

export const ganttApi = {
  getGorevler: () =>
    api.get<GorevYanitDto[]>('/projegorev/benim'),

  getOgrenciGorevler: (ogrenciId: string) =>
    api.get<GorevYanitDto[]>(`/projegorev/ogrenci/${ogrenciId}`),

  olustur: (dto: GorevOlusturDto) =>
    api.post<GorevYanitDto>('/projegorev', dto),

  guncelle: (id: number, dto: GorevGuncelleDto) =>
    api.put<GorevYanitDto>(`/projegorev/${id}`, dto),

  sil: (id: number) =>
    api.delete(`/projegorev/${id}`),
};
