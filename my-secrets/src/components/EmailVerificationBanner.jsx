import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';

function EmailVerificationBanner() {
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    if (user?.isEmailVerified) {
        return null;
    }

    const handleResend = async () => {
        setLoading(true);
        setMessage('');

        try {
            await api.auth.resendVerification(user.email);
            setMessage('✅ Verifikacioni email je ponovo poslat! Proverite vaš inbox.');
        } catch (err) {
            setMessage('❌ ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="alert alert-warning" style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px'
        }}>
            <div style={{ flex: 1 }}>
                <strong>⚠️ Email nije verifikovan</strong>
                <p style={{ margin: '8px 0 0 0', fontSize: '14px' }}>
                    Molimo verifikujte vaš email kako biste koristili sve funkcionalnosti.
                </p>
                {message && (
                    <p style={{ margin: '8px 0 0 0', fontSize: '14px', fontWeight: 500 }}>
                        {message}
                    </p>
                )}
            </div>
            <button
                onClick={handleResend}
                disabled={loading}
                className="btn-small"
                style={{
                    background: '#ed8936',
                    color: 'white',
                    boxShadow: '0 4px 15px rgba(237, 137, 54, 0.4)'
                }}
            >
                {loading ? 'Slanje...' : '📧 Pošalji ponovo'}
            </button>
        </div>
    );
}

export default EmailVerificationBanner;
