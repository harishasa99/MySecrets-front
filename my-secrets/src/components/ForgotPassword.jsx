import { useState } from 'react';
import api from '../services/api';

function ForgotPassword({ onBack }) {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await api.auth.forgotPassword(email);
            setSuccess(true);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="auth-card">
                <div className="success-icon">📧</div>
                <h1>Email Poslat!</h1>
                <div className="alert alert-success">
                    Ako email postoji u našem sistemu, poslali smo vam instrukcije za reset lozinke.
                    Proverite vaš inbox i spam folder.
                </div>
                <button onClick={onBack} className="btn-primary">
                    Nazad na login
                </button>
            </div>
        );
    }

    return (
        <div className="auth-card">
            <div className="auth-logo">🔑</div>
            <h1>Zaboravljena Lozinka</h1>
            <p className="subtitle">Unesite vaš email</p>

            {error && <div className="alert alert-error">{error}</div>}

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="vasemail@example.com"
                        required
                    />
                </div>

                <button type="submit" disabled={loading} className="btn-primary">
                    {loading ? 'Slanje...' : 'Pošalji Reset Link'}
                </button>
                <button type="button" className="btn-secondary" onClick={onBack}>
                    Nazad
                </button>
            </form>
        </div>
    );
}

export default ForgotPassword;
