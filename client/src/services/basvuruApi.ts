import api from './api';

export interface BasvuruOlusturDto {
  projeAdi: string;
  aciklama: string;
  danismanId: string;
}

export interface BasvuruDurumGuncelleDto {
  durum: number;
  danismanNotu?: string;
}

export interface BasvuruYanitDto {
  id: number;
  projeAdi: string;
  aciklama: string;
  durum: number;
  durumMetni: string;
  danismanNotu?: string;
  olusturulmaTarihi: string;
  guncellemeTarihi?: string;
  ogrenciId: string;
  ogrenciAdi: string;
  danismanId: string;
  danismanAdi: string;
}

export interface KullaniciYanitDto {
  id: string;
  adSoyad: string;
  email: string;
}

export const BasvuruDurumu = {
  Beklemede: 0,
  Onaylandi: 1,
  Reddedildi: 2,
} as const;

export const basvuruApi = {
  olustur: (dto: BasvuruOlusturDto) =>
    api.post<BasvuruYanitDto>('/basvuru', dto),

  beniminkileriGetir: () =>
    api.get<BasvuruYanitDto[]>('/basvuru/benim'),

  gelenBasvurulariGetir: () =>
    api.get<BasvuruYanitDto[]>('/basvuru/gelen'),

  durumGuncelle: (id: number, dto: BasvuruDurumGuncelleDto) =>
    api.put<BasvuruYanitDto>(`/basvuru/${id}/durum`, dto),
};

export const kullaniciApi = {
  danismanlariGetir: () =>
    api.get<KullaniciYanitDto[]>('/kullanici/danismanlar'),
};
