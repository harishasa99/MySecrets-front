import { useState, useEffect } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import api from '../services/api';

function ResetPassword() {
    const [formData, setFormData] = useState({
        newPassword: '',
        confirmNewPassword: '',
    });
    const [token, setToken] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const resetToken = params.get('token');

        if (!resetToken) {
            setError('Nevažeći reset link');
        } else {
            setToken(resetToken);
        }
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (formData.newPassword !== formData.confirmNewPassword) {
            setError('Passwordi se ne poklapaju');
            return;
        }

        setLoading(true);

        try {
            await api.auth.resetPassword(token, formData.newPassword, formData.confirmNewPassword);
            setSuccess(true);
            setTimeout(() => {
                window.location.href = '/';
            }, 3000);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (!token) {
        return (
            <div className="auth-card">
                <div className="auth-logo">❌</div>
                <h1>Nevažeći Link</h1>
                <div className="alert alert-error">Reset link nije validan ili je istekao</div>
                <button onClick={() => window.location.href = '/'} className="btn-primary">
                    Nazad na početnu
                </button>
            </div>
        );
    }

    if (success) {
        return (
            <div className="auth-card">
                <div className="success-icon">✅</div>
                <h1>Lozinka Promenjena!</h1>
                <div className="alert alert-success">
                    Vaša lozinka je uspešno promenjena. Bićete preusmereni na login...
                </div>
            </div>
        );
    }

    return (
        <div className="auth-card">
            <div className="auth-logo">🔑</div>
            <h1>Nova Lozinka</h1>
            <p className="subtitle">Unesite vašu novu lozinku</p>

            {error && <div className="alert alert-error">{error}</div>}

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Nova Lozinka</label>
                    <div className="input-with-icon">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            value={formData.newPassword}
                            onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                            placeholder="Unesite novu lozinku"
                            required
                            minLength={8}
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
                        Minimum 8 karaktera, jedno veliko slovo, jedan broj i jedan specijalni karakter
                    </small>
                </div>

                <div className="form-group">
                    <label>Potvrdi Novu Lozinku</label>
                    <div className="input-with-icon">
                        <input
                            type={showConfirmPassword ? 'text' : 'password'}
                            value={formData.confirmNewPassword}
                            onChange={(e) => setFormData({ ...formData, confirmNewPassword: e.target.value })}
                            placeholder="Potvrdite novu lozinku"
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
                    {loading ? 'Čuvanje...' : 'Promeni Lozinku'}
                </button>
            </form>
        </div>
    );
}

export default ResetPassword;
