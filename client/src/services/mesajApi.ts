import api from './api';

export interface MesajKisiDto {
  kullaniciId: string;
  adSoyad: string;
  email: string;
  basvuruId: number;
  projeAdi: string;
  okunmamisSayisi: number;
}

export interface MesajYanitDto {
  id: number;
  gonderenId: string;
  gonderenAdi: string;
  aliciId: string;
  aliciAdi: string;
  basvuruId: number;
  konu: string;
  icerik: string;
  olusturulmaTarihi: string;
  okundu: boolean;
}

export interface MesajGonderDto {
  aliciId: string;
  konu: string;
  icerik: string;
}

export const mesajApi = {
  kisileriGetir: () =>
    api.get<MesajKisiDto[]>('/mesaj/kisiler'),

  gelenKutusuGetir: () =>
    api.get<MesajYanitDto[]>('/mesaj/gelen'),

  gonderilenKutusuGetir: () =>
    api.get<MesajYanitDto[]>('/mesaj/gonderilen'),

  geriDonusumKutusuGetir: () =>
    api.get<MesajYanitDto[]>('/mesaj/geri-donusum'),

  konusmayiGetir: (digerKullaniciId: string) =>
    api.get<MesajYanitDto[]>(`/mesaj/konusma/${digerKullaniciId}`),

  gonder: (dto: MesajGonderDto) =>
    api.post<MesajYanitDto>('/mesaj', dto),

  mesajiOkunduYap: (mesajId: number) =>
    api.patch(`/mesaj/${mesajId}/okundu`),

  mesajiSil: (mesajId: number) =>
    api.patch(`/mesaj/${mesajId}/sil`),

  mesajiGeriYukle: (mesajId: number) =>
    api.patch(`/mesaj/${mesajId}/geri-yukle`),

  konusmayiOkunduYap: (digerKullaniciId: string) =>
    api.patch(`/mesaj/konusma/${digerKullaniciId}/okundu`),

  okunmamisSayisi: () =>
    api.get<{ sayi: number }>('/mesaj/okunmamis-sayisi'),
};
