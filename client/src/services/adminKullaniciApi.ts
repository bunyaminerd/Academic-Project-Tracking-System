import api from './api';

export interface AdminDanismanDto {
  id: string;
  adSoyad: string;
  email: string;
  kontenjan: number;
  mevcutOgrenciSayisi: number;
}

export const adminKullaniciApi = {
  danismanlariGetir: () => api.get<AdminDanismanDto[]>('/AdminKullanici/danismanlar'),
  kontenjanGuncelle: (id: string, kontenjan: number) => api.put(`/AdminKullanici/danisman-kontenjan/${id}`, kontenjan),
  excelOgrenciYukle: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/AdminKullanici/excel-ogrenci-yukle', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};
