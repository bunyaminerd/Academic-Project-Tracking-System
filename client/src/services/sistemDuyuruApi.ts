import api from './api';

export interface SistemDuyuruDto {
  id?: number;
  baslik: string;
  mesaj: string;
  olusturulmaTarihi?: string;
  aktifMi?: boolean;
}

export const sistemDuyuruApi = {
  getAktifler: () => api.get<SistemDuyuruDto[]>('/SistemDuyuru/aktif'),
  getAll: () => api.get<SistemDuyuruDto[]>('/SistemDuyuru'),
  olustur: (dto: SistemDuyuruDto) => api.post('/SistemDuyuru', dto),
  toggleDurum: (id: number) => api.put(`/SistemDuyuru/${id}/durum`),
  sil: (id: number) => api.delete(`/SistemDuyuru/${id}`)
};
