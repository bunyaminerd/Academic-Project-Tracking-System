using APTYS.Core.Interfaces;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using System.Net;
using System.Net.Mail;

namespace APTYS.Infrastructure.Services;

public class EpostaService : IEpostaService
{
    private readonly IConfiguration _configuration;
    private readonly ILogger<EpostaService> _logger;

    public EpostaService(IConfiguration configuration, ILogger<EpostaService> logger)
    {
        _configuration = configuration;
        _logger = logger;
    }

    public async Task GonderAsync(string aliciEmail, string konu, string icerik)
    {
        var smtpAyarlari = _configuration.GetSection("SmtpSettings");
        var host = smtpAyarlari["Host"];
        var port = int.Parse(smtpAyarlari["Port"] ?? "587");
        var kullaniciAdi = smtpAyarlari["Username"];
        var sifre = smtpAyarlari["Password"];
        var gonderenEmail = smtpAyarlari["SenderEmail"];
        var gonderenAd = smtpAyarlari["SenderName"] ?? "APTYS";

        if (string.IsNullOrEmpty(host) || string.IsNullOrEmpty(kullaniciAdi))
        {
            _logger.LogWarning("SMTP ayarları yapılandırılmamış. E-posta gönderilmedi: {Konu} -> {Alici}", konu, aliciEmail);
            return;
        }

        try
        {
            using var client = new SmtpClient(host, port)
            {
                Credentials = new NetworkCredential(kullaniciAdi, sifre),
                EnableSsl = true
            };

            var mesaj = new MailMessage
            {
                From = new MailAddress(gonderenEmail ?? kullaniciAdi, gonderenAd),
                Subject = konu,
                Body = icerik,
                IsBodyHtml = true
            };
            mesaj.To.Add(aliciEmail);

            await client.SendMailAsync(mesaj);
            _logger.LogInformation("E-posta gönderildi: {Konu} -> {Alici}", konu, aliciEmail);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "E-posta gönderilemedi: {Konu} -> {Alici}", konu, aliciEmail);
        }
    }
}
