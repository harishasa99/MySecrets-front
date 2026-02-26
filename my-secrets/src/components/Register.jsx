import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import api from '../services/api';

function Register({ onSwitchToLogin }) {
    const [formData, setFormData] = useState({
        email: '',
        username: '',
        password: '',
        confirmPassword: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('Passwordi se ne poklapaju');
            return;
        }

        setLoading(true);

        try {
            await api.auth.register(formData);
            setSuccess(true);

            setTimeout(() => {
                onSwitchToLogin();
            }, 3000);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="auth-card success-screen">
                <div className="success-icon">✅</div>
                <h1>Registracija Uspešna!</h1>
                <div className="alert alert-success">
                    <p className="success-title">📧 Verifikacioni email je poslat na</p>
                    <p className="success-email">{formData.email}</p>
                    <p className="success-text">
                        Molimo proverite vaš inbox i kliknite na verifikacioni link da aktivirate nalog.
                    </p>
                    <p className="success-hint">
                        Proverite i spam folder ako ne vidite email.
                    </p>
                </div>
                <button onClick={onSwitchToLogin} className="btn-primary">
                    Nazad na login
                </button>
                <p className="redirect-text">
                    Automatski prelazak na login za 3 sekunde...
                </p>
            </div>
        );
    }

    return (
        <div className="auth-card">
            <div className="auth-logo">🔐</div>
            <h1>MySecrets</h1>
            <p className="subtitle">Kreirajte svoj nalog</p>

            {error && <div className="alert alert-error">{error}</div>}

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Email</label>
                    <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="vasemail@example.com"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Username</label>
                    <input
                        type="text"
                        value={formData.username}
                        onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                        placeholder="Izaberite username"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Password</label>
                    <div className="input-with-icon">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            placeholder="Unesite password"
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="icon-btn"
                            title={showPassword ? 'Sakrij password' : 'Prikaži password'}
                        >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>
                    <small className="input-hint">
                        Min 8 karaktera, jedno veliko slovo, jedan broj i specijalni karakter
                    </small>
                </div>

                <div className="form-group">
                    <label>Potvrdi Password</label>
                    <div className="input-with-icon">
                        <input
                            type={showConfirmPassword ? 'text' : 'password'}
                            value={formData.confirmPassword}
                            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                            placeholder="Potvrdite password"
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="icon-btn"
                            title={showConfirmPassword ? 'Sakrij password' : 'Prikaži password'}
                        >
                            {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>
                </div>

                <button type="submit" disabled={loading} className="btn-primary">
                    {loading ? 'Registrovanje...' : 'Registruj se'}
                </button>
            </form>

            <div className="auth-footer">
                <span>Već imate nalog? </span>
                <span onClick={onSwitchToLogin} className="link-text">
                    Prijavite se
                </span>
            </div>
        </div>
    );
}

export default Register;
