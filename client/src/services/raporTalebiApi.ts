import api from './api';

export const TalepDurumu = {
  Beklemede: 0,
  Karsilandi: 1,
} as const;
export type TalepDurumu = (typeof TalepDurumu)[keyof typeof TalepDurumu];

export interface TalepYanitDto {
  id: number;
  mesaj?: string;
  haftaNo?: number;
  durum: TalepDurumu;
  durumMetni: string;
  olusturulmaTarihi: string;
  karsilanmaTarihi?: string;
  danismanId: string;
  danismanAdi: string;
  ogrenciId: string;
  ogrenciAdi: string;
  basvuruId: number;
  projeAdi: string;
}

export interface TalepOlusturDto {
  ogrenciId: string;
  mesaj?: string;
  haftaNo?: number;
}

export const raporTalebiApi = {
  olustur: (dto: TalepOlusturDto) =>
    api.post<TalepYanitDto>('/rapor-talebi', dto),

  ogrenciTalepleri: (ogrenciId: string) =>
    api.get<TalepYanitDto[]>(`/rapor-talebi/ogrenci/${ogrenciId}`),

  bekleyenTalepleri: () =>
    api.get<TalepYanitDto[]>('/rapor-talebi/bekleyen'),
};
