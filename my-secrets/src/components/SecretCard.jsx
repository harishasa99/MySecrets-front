import { useState } from 'react';
import { Eye, EyeOff, Edit2, Trash2, ExternalLink, Lock } from 'lucide-react';
import api from '../services/api';

function SecretCard({ secret, onEdit, onDelete }) {
    const [decryptedPassword, setDecryptedPassword] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleDecrypt = async () => {
        if (decryptedPassword) {
            setDecryptedPassword(null);
            return;
        }

        setLoading(true);
        try {
            const response = await api.secrets.decrypt(secret.id);
            setDecryptedPassword(response.data.decryptedPassword);
        } catch (err) {
            alert('Greška pri dešifrovanju: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="secret-card">
            <div className="secret-header">
                <div className="secret-title">{secret.title}</div>
                <div className="secret-actions">
                    <button
                        className="btn-small btn-success"
                        onClick={() => onEdit(secret)}
                    >
                        <Edit2 size={16} />
                        <span>Izmeni</span>
                    </button>
                    <button
                        className="btn-small btn-danger"
                        onClick={() => onDelete(secret.id)}
                    >
                        <Trash2 size={16} />
                        <span>Obriši</span>
                    </button>
                </div>
            </div>

            <div className="secret-info">
                <span className="secret-label">Website:</span>
                <a
                    href={secret.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    {secret.websiteUrl} <ExternalLink size={14} />
                </a>
            </div>

            <div className="secret-info">
                <span className="secret-label">Username:</span>
                {secret.username}
            </div>

            {secret.notes && (
                <div className="secret-info">
                    <span className="secret-label">Napomene:</span>
                    {secret.notes}
                </div>
            )}

            <div className="password-reveal">
                <button
                    className="btn-small"
                    onClick={handleDecrypt}
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <Lock size={16} />
                            <span>Učitavanje...</span>
                        </>
                    ) : decryptedPassword ? (
                        <>
                            <EyeOff size={16} />
                            <span>Sakrij</span>
                        </>
                    ) : (
                        <>
                            <Eye size={16} />
                            <span>Prikaži</span>
                        </>
                    )}
                </button>
                {decryptedPassword && (
                    <div className="password-text">{decryptedPassword}</div>
                )}
            </div>
        </div>
    );
}

export default SecretCard;
