import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';

function VerifyEmail() {
    const { login } = useAuth();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        const verifyEmail = async () => {
            const params = new URLSearchParams(window.location.search);
            const token = params.get('token');

            if (!token) {
                setError('Nevažeći verifikacioni link');
                setLoading(false);
                return;
            }

            try {
                const response = await api.auth.verifyEmail(token);
                login(response.data.accessToken, response.data.user);
                setSuccess(true);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        verifyEmail();
    }, [login]);

    if (loading) {
        return (
            <div className="auth-card">
                <div className="loading">Verifikujemo vaš email...</div>
            </div>
        );
    }

    if (success) {
        return (
            <div className="auth-card">
                <div className="success-icon">✅</div>
                <h1>Email Verifikovan!</h1>
                <div className="alert alert-success">
                    Vaš email je uspešno verifikovan! Bićete automatski preusmereni na dashboard...
                </div>
            </div>
        );
    }

    return (
        <div className="auth-card">
            <div className="auth-logo">❌</div>
            <h1>Greška pri verifikaciji</h1>
            <div className="alert alert-error">{error}</div>
            <button onClick={() => window.location.href = '/'} className="btn-primary">
                Nazad na početnu
            </button>
        </div>
    );
}

export default VerifyEmail;
