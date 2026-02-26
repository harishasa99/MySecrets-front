import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import api from '../services/api';

function SecretFormModal({ secret, onClose, onSave }) {
    const [formData, setFormData] = useState({
        title: secret?.title || '',
        websiteUrl: secret?.websiteUrl || '',
        username: secret?.username || '',
        password: '',
        notes: secret?.notes || '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            if (secret) {
                await api.secrets.update(secret.id, formData);
            } else {
                await api.secrets.create(formData);
            }
            onSave();
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>{secret ? 'Izmeni tajnu' : 'Dodaj novu tajnu'}</h2>
                    <button className="close-btn" onClick={onClose}>×</button>
                </div>

                {error && <div className="alert alert-error">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Naslov *</label>
                        <input
                            type="text"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            placeholder="Npr. Gmail nalog"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Website URL *</label>
                        <input
                            type="url"
                            value={formData.websiteUrl}
                            onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                            placeholder="https://example.com"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Username *</label>
                        <input
                            type="text"
                            value={formData.username}
                            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                            placeholder="Unesite username"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Password {!secret && '*'}</label>
                        <div className="input-with-icon">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                placeholder="Unesite password"
                                required={!secret}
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
                        {secret && <small className="input-hint">Ostavite prazno ako ne želite da promenite</small>}
                    </div>

                    <div className="form-group">
                        <label>Napomene</label>
                        <textarea
                            value={formData.notes}
                            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                            placeholder="Dodatne napomene (opciono)"
                        />
                    </div>

                    <button type="submit" disabled={loading} className="btn-primary">
                        {loading ? 'Čuvanje...' : 'Sačuvaj'}
                    </button>
                    <button type="button" className="btn-secondary" onClick={onClose}>
                        Otkaži
                    </button>
                </form>
            </div>
        </div>
    );
}

export default SecretFormModal;
