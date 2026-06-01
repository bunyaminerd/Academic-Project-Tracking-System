import api from './api';

export interface ProjeNotuDto {
  id: number;
  icerik: string;
  yazanId: string;
  yazanAdi: string;
  olusturulmaTarihi: string;
  benimMi: boolean;
}

export const projeNotuApi = {
  notlariGetir: (ogrenciId: string) =>
    api.get<ProjeNotuDto[]>(`/ProjeNotu/${ogrenciId}`),

  notEkle: (ogrenciId: string, icerik: string) =>
    api.post<ProjeNotuDto>(`/ProjeNotu/${ogrenciId}`, { icerik }),

  notSil: (id: number) =>
    api.delete(`/ProjeNotu/${id}`),
};
