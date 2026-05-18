namespace APTYS.Core.Interfaces;

public interface IEpostaService
{
    Task GonderAsync(string aliciEmail, string konu, string icerik);
}
