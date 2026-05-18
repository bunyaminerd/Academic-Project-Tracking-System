import api from './api';

export interface DuyuruYanitDto {
  id: number;
  baslik: string;
  icerik: string;
  olusturulmaTarihi: string;
  guncellemeTarihi?: string;
  danismanId: string;
  danismanAdi: string;
}

export interface DuyuruOlusturDto {
  baslik: string;
  icerik: string;
}

export const danismanDuyuruApi = {
  olustur: (dto: DuyuruOlusturDto) =>
    api.post<DuyuruYanitDto>('/danisman-duyuru', dto),

  benimDuyurularim: () =>
    api.get<DuyuruYanitDto[]>('/danisman-duyuru/benim'),

  ogrenciDuyurulari: () =>
    api.get<DuyuruYanitDto[]>('/danisman-duyuru/ogrencim'),
};
