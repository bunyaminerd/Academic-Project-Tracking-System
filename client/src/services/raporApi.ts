import api from './api';

export interface RaporOlusturDto {
  haftaNo: number;
  baslik: string;
  icerik: string;
  tamamlandi: boolean;
  raporTarihi: string;
}

export interface RaporGuncelleDto {
  baslik: string;
  icerik: string;
  tamamlandi: boolean;
  raporTarihi: string;
}

export interface RaporYanitDto {
  id: number;
  haftaNo: number;
  baslik: string;
  icerik: string;
  tamamlandi: boolean;
  raporTarihi: string;
  olusturulmaTarihi: string;
  guncellemeTarihi?: string;
  ogrenciId: string;
  ogrenciAdi: string;
  basvuruId: number;
  projeAdi: string;
}

export interface OnayliOgrenciDto {
  ogrenciId: string;
  adSoyad: string;
  email: string;
  projeAdi: string;
  basvuruId: number;
  onayTarihi?: string;
}

export const raporApi = {
  olustur: (dto: RaporOlusturDto) =>
    api.post<RaporYanitDto>('/rapor', dto),

  beniminkileriGetir: () =>
    api.get<RaporYanitDto[]>('/rapor/benim'),

  ogrenciRaporlariniGetir: (ogrenciId: string) =>
    api.get<RaporYanitDto[]>(`/rapor/ogrenci/${ogrenciId}`),

  guncelle: (id: number, dto: RaporGuncelleDto) =>
    api.put<RaporYanitDto>(`/rapor/${id}`, dto),

  sil: (id: number) =>
    api.delete(`/rapor/${id}`),
};

export const onayliOgrencilerApi = {
  getir: () =>
    api.get<OnayliOgrenciDto[]>('/basvuru/ogrencilerim'),
};
