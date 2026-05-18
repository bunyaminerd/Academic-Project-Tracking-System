import api from './api';

export const bildirimApi = {
    hepsiniGetir: () => api.get('/bildirim'),
    okunmamisSayisi: () => api.get('/bildirim/okunmamis-sayisi'),
    okunduIsaretle: (id: number) => api.patch(`/bildirim/${id}/okundu`),
    tumunuOku: () => api.patch('/bildirim/tumunu-oku'),
};
