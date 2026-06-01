import api from './api';

export interface DanismanProjeKonusuYanitDto {
  id: number;
  baslik: string;
  aciklama: string;
  aktifMi: boolean;
  danismanId: string;
  danismanAdi: string;
}

export interface DanismanProjeKonusuOlusturDto {
  baslik: string;
  aciklama: string;
}

export const danismanProjeKonusuApi = {
  danismanKonulariniGetir: (danismanId: string) => api.get<DanismanProjeKonusuYanitDto[]>(`/DanismanProjeKonusu/danisman/${danismanId}`),
  kendiKonularimiGetir: () => api.get<DanismanProjeKonusuYanitDto[]>('/DanismanProjeKonusu/benim'),
  olustur: (dto: DanismanProjeKonusuOlusturDto) => api.post<DanismanProjeKonusuYanitDto>('/DanismanProjeKonusu', dto),
  sil: (id: number) => api.delete(`/DanismanProjeKonusu/${id}`)
};
