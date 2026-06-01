import api from './api';

export interface KullaniciYanitDto {
  id: string;
  adSoyad: string;
  email: string;
}

export const kullaniciApi = {
  danismanlariGetir: () => api.get<KullaniciYanitDto[]>('/kullanici/danismanlar'),
};
