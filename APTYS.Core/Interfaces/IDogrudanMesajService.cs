using APTYS.Core.DTOs.Mesaj;

namespace APTYS.Core.Interfaces;

public interface IDogrudanMesajService
{
    Task<List<MesajKisiDto>> KisileriGetirAsync(string kullaniciId, string rol);
    Task<List<MesajYanitDto>> GelenKutusuGetirAsync(string kullaniciId, string rol);
    Task<List<MesajYanitDto>> GonderilenKutusuGetirAsync(string kullaniciId, string rol);
    Task<List<MesajYanitDto>> GeriDonusumKutusuGetirAsync(string kullaniciId, string rol);
    Task<(bool basarili, string? hata, List<MesajYanitDto>? mesajlar)> KonusmayiGetirAsync(string kullaniciId, string rol, string digerKullaniciId);
    Task<(bool basarili, string? hata, MesajYanitDto? mesaj)> MesajGonderAsync(string kullaniciId, string rol, MesajGonderDto dto);
    Task<(bool basarili, string? hata)> MesajiOkunduYapAsync(string kullaniciId, string rol, int mesajId);
    Task<(bool basarili, string? hata)> MesajiSilAsync(string kullaniciId, string rol, int mesajId);
    Task<(bool basarili, string? hata)> MesajiGeriYukleAsync(string kullaniciId, string rol, int mesajId);
    Task<(bool basarili, string? hata)> KonusmayiOkunduYapAsync(string kullaniciId, string rol, string digerKullaniciId);
    Task<int> OkunmamisMesajSayisiAsync(string kullaniciId, string rol);
}
