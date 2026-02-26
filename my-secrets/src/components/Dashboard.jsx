import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';
import SecretCard from './SecretCard';
import SecretFormModal from './SecretFormModal';
import EmailVerificationBanner from './EmailVerificationBanner';

function Dashboard() {
    const { user, logout } = useAuth();
    const [secrets, setSecrets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingSecret, setEditingSecret] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    const loadSecrets = async () => {
        setLoading(true);
        try {
            const response = await api.secrets.getAll({ searchTerm });
            setSecrets(response.data.secrets);
        } catch (err) {
            alert('Greška pri učitavanju: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadSecrets();
    }, [searchTerm]);

    const handleEdit = (secret) => {
        setEditingSecret(secret);
        setShowModal(true);
    };

    const handleDelete = async (id) => {
        if (!confirm('Da li ste sigurni da želite da obrišete ovu tajnu?')) return;

        try {
            await api.secrets.delete(id);
            loadSecrets();
        } catch (err) {
            alert('Greška pri brisanju: ' + err.message);
        }
    };

    const handleModalClose = () => {
        setShowModal(false);
        setEditingSecret(null);
    };

    const handleSave = () => {
        handleModalClose();
        loadSecrets();
    };

    return (
        <div className="dashboard">
            <div className="header">
                <div>
                    <h1>🔐 MySecrets</h1>
                    <div className="user-info">Prijavljen kao: {user?.username}</div>
                </div>
                <button className="btn-small btn-danger" onClick={logout}>
                    Odjavi se
                </button>
            </div>

            <EmailVerificationBanner />

            <div className="search-bar">
                <input
                    type="text"
                    placeholder="Pretraži tajne..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="actions-bar">
                <button className="btn-small btn-success" onClick={() => setShowModal(true)}>
                    ➕ Dodaj novu tajnu
                </button>
                <button className="btn-small" onClick={() => api.secrets.exportCsv()}>
                    📥 Export CSV
                </button>
                <button className="btn-small" onClick={() => api.secrets.exportTxt()}>
                    📥 Export TXT
                </button>
            </div>

            {loading ? (
                <div className="loading">Učitavanje...</div>
            ) : secrets.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-state-icon">🔒</div>
                    <h3>Nemate sačuvanih tajni</h3>
                    <p>Kliknite na "Dodaj novu tajnu" da započnete</p>
                </div>
            ) : (
                <div className="secrets-grid">
                    {secrets.map((secret) => (
                        <SecretCard
                            key={secret.id}
                            secret={secret}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                        />
                    ))}
                </div>
            )}

            {showModal && (
                <SecretFormModal
                    secret={editingSecret}
                    onClose={handleModalClose}
                    onSave={handleSave}
                />
            )}
        </div>
    );
}

export default Dashboard;
