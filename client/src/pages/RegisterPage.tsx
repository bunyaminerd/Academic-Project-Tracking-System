import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await api.post('/auth/register', formData);
      navigate('/login');
    } catch (err: unknown) {
      const errObj = err as { response?: { data?: unknown } };
      const data = errObj?.response?.data;
      const msg = typeof data === 'object' && data !== null && 'DuplicateEmail' in data
        ? 'Bu e-posta adresi zaten kayıtlı.'
        : Array.isArray(data)
          ? (data as { description?: string }[]).map((e) => e.description).join(', ')
          : 'Kayıt işlemi başarısız. Lütfen tekrar deneyin.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-form-card aptys-card">
      <h2>Yeni Hesap Oluştur</h2>
      <p className="form-subtitle">Tüm yeni kayıtlar öğrenci olarak oluşturulur. Danışman yetkisi sistem yöneticisi tarafından verilir.</p>

      {error && <div className="error-msg">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="fullName">Ad Soyad</label>
          <input
            id="fullName"
            type="text"
            name="fullName"
            className="aptys-input"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Örn: Ahmet Yılmaz"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">E-posta</label>
          <input
            id="email"
            type="email"
            name="email"
            className="aptys-input"
            value={formData.email}
            onChange={handleChange}
            placeholder="ornek@universite.edu.tr"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Şifre</label>
          <input
            id="password"
            type="password"
            name="password"
            className="aptys-input"
            value={formData.password}
            onChange={handleChange}
            placeholder="••••••••"
            required
          />
        </div>
        <button
          type="submit"
          className="aptys-btn aptys-btn-primary"
          disabled={loading}
        >
          {loading ? 'Kaydediliyor...' : 'Kayıt Ol'}
        </button>
      </form>

      <div className="form-footer">
        Zaten hesabınız var mı? <Link to="/login">Giriş yapın</Link>
      </div>
    </div>
  );
};

export default RegisterPage;
