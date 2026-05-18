import api from './api';

export const GeriBildirimDurumu = {
  Yeterli: 0,
  Eksik: 1,
  RevizeEdilmeli: 2,
} as const;
export type GeriBildirimDurumu = (typeof GeriBildirimDurumu)[keyof typeof GeriBildirimDurumu];

export interface GeriBildirimYanitDto {
  id: number;
  not: string;
  durum: GeriBildirimDurumu;
  durumMetni: string;
  olusturulmaTarihi: string;
  guncellemeTarihi?: string;
  danismanId: string;
  danismanAdi: string;
  ogrenciId: string;
  raporId: number;
  haftaNo: number;
}

export interface GeriBildirimOlusturDto {
  raporId: number;
  ogrenciId: string;
  not: string;
  durum: GeriBildirimDurumu;
}

export function durumRengi(durum: GeriBildirimDurumu): string {
  switch (durum) {
    case GeriBildirimDurumu.Yeterli:        return 'gb-durum--yeterli';
    case GeriBildirimDurumu.Eksik:          return 'gb-durum--eksik';
    case GeriBildirimDurumu.RevizeEdilmeli: return 'gb-durum--revize';
    default: return '';
  }
}

export const geriBildirimApi = {
  olusturVeyaGuncelle: (dto: GeriBildirimOlusturDto) =>
    api.post<GeriBildirimYanitDto>('/geri-bildirim', dto),

  raporaBildirimGetir: (raporId: number) =>
    api.get<GeriBildirimYanitDto>(`/geri-bildirim/rapor/${raporId}`),

  ogrenciBildirimleri: (ogrenciId: string) =>
    api.get<GeriBildirimYanitDto[]>(`/geri-bildirim/ogrenci/${ogrenciId}`),
};
