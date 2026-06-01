import api from './api';

export interface SistemAyarYanitDto {
  anahtar: string;
  deger: string;
  aciklama?: string;
}

export const sistemAyarApi = {
  getir: (anahtar: string) => api.get<SistemAyarYanitDto>(`/SistemAyar/${anahtar}`),
  guncelle: (anahtar: string, deger: string) => api.put<SistemAyarYanitDto>(`/SistemAyar/${anahtar}`, { deger })
};
