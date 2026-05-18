using APTYS.Core.DTOs.Bildirim;

namespace APTYS.Core.Interfaces;

public interface IBildirimService
{
    Task<List<BildirimYanitDto>> KullaniciBildirimleriniGetir(string kullaniciId);
    Task<int> OkunmamisSayisi(string kullaniciId);
    Task OkunduIsaretle(int bildirimId, string kullaniciId);
    Task TumunuOkunduIsaretle(string kullaniciId);
    Task BildirimOlustur(string kullaniciId, string baslik, string mesaj, string? baglantiUrl = null);
}
