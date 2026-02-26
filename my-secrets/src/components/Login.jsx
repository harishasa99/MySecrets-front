import { useState, useEffect } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';

function Login({ onSwitchToRegister, onSwitchToForgotPassword }) {
    const { login } = useAuth();
    const [formData, setFormData] = useState({
        emailOrUsername: '',
        password: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [needsVerification, setNeedsVerification] = useState(false);
    const [resendLoading, setResendLoading] = useState(false);
    const [resendMessage, setResendMessage] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => {
        const script = document.createElement('script');
        script.src = 'https://accounts.google.com/gsi/client';
        script.async = true;
        script.defer = true;
        document.body.appendChild(script);

        script.onload = () => {
            if (window.google) {
                const clientId = '741693845824-076mumjujnbdonus2qk7jk5sete88cbp.apps.googleusercontent.com';

                window.google.accounts.id.initialize({
                    client_id: clientId,
                    callback: handleGoogleResponse,
                });

                window.google.accounts.id.renderButton(
                    document.getElementById('google-signin-button'),
                    {
                        theme: 'outline',
                        size: 'large',
                        width: '100%',
                        text: 'continue_with',
                        locale: 'sr'
                    }
                );
            }
        };

        return () => {
            if (document.body.contains(script)) {
                document.body.removeChild(script);
            }
        };
    }, []);

    const handleGoogleResponse = async (response) => {
        try {
            setLoading(true);
            setError('');
            setNeedsVerification(false);

            const result = await api.auth.googleLogin(response.credential);
            login(result.data.accessToken, result.data.user);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setNeedsVerification(false);
        setResendMessage('');
        setLoading(true);

        try {
            const response = await api.auth.login(formData);
            login(response.data.accessToken, response.data.user);
        } catch (err) {
            setError(err.message);

            if (err.message.includes('Email nije verifikovan') ||
                err.message.includes('verifikujte email')) {
                setNeedsVerification(true);
            }
        } finally {
            setLoading(false);
        }
    };

    const handleResendVerification = async () => {
        setResendLoading(true);
        setResendMessage('');
        setError('');

        try {
            await api.auth.resendVerification(formData.emailOrUsername);
            setResendMessage('✅ Verifikacioni email je poslat! Proverite vaš inbox.');
        } catch (err) {
            setResendMessage('❌ ' + err.message);
        } finally {
            setResendLoading(false);
        }
    };

    return (
        <div className="auth-card">
            <div className="auth-logo">🔐</div>
            <h1>MySecrets</h1>
            <p className="subtitle">Sigurno čuvanje vaših lozinki</p>

            {error && (
                <div className="alert alert-error">
                    <span>{error}</span>
                    {needsVerification && (
                        <button
                            onClick={handleResendVerification}
                            disabled={resendLoading}
                            className="btn-link"
                        >
                            {resendLoading ? 'Slanje...' : '📧 Pošalji verifikacioni email ponovo'}
                        </button>
                    )}
                </div>
            )}

            {resendMessage && (
                <div className={`alert ${resendMessage.startsWith('✅') ? 'alert-success' : 'alert-error'}`}>
                    {resendMessage}
                </div>
            )}

            <div className="google-signin-wrapper">
                <div id="google-signin-button"></div>
            </div>

            <div className="divider">
                <span>ili</span>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Email ili Username</label>
                    <input
                        type="text"
                        value={formData.emailOrUsername}
                        onChange={(e) => setFormData({ ...formData, emailOrUsername: e.target.value })}
                        placeholder="Unesite email ili username"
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
                </div>

                <div className="forgot-password">
                    <span onClick={onSwitchToForgotPassword} className="link-text">
                        Zaboravili ste lozinku?
                    </span>
                </div>

                <button type="submit" disabled={loading} className="btn-primary">
                    {loading ? 'Prijavljivanje...' : 'Prijavi se'}
                </button>
            </form>

            <div className="auth-footer">
                <span>Nemate nalog? </span>
                <span onClick={onSwitchToRegister} className="link-text">
                    Registrujte se
                </span>
            </div>
        </div>
    );
}

export default Login;
