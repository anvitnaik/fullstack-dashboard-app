import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import API from '../api/axios';
import './ItemForm.css';

const ItemForm = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditing = Boolean(id);

    useEffect(() => {
        if (isEditing) {
            const fetchItem = async () => {
                try {
                    const res = await API.get(`/items/${id}`);
                    setTitle(res.data.title);
                    setDescription(res.data.description || '');
                } catch (err) {
                    console.error('Failed to fetch item', err);
                    navigate('/dashboard');
                }
            };
            fetchItem();
        }
    }, [id, isEditing, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        if (!title.trim()) {
            setError('Title is required');
            setIsLoading(false);
            return;
        }

        try {
            if (isEditing) {
                await API.put(`/items/${id}`, { title, description });
            } else {
                await API.post('/items', { title, description });
            }
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Something went wrong');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="form-container">
            <div className="form-card">
                <h2>{isEditing ? 'Edit Item' : 'Add New Item'}</h2>

                {error && <div className="error-msg">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Title</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Enter item title"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Description</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Enter item description (optional)"
                            rows={4}
                        />
                    </div>
                    <div className="form-buttons">
                        <button type="submit" className="btn-primary" disabled={isLoading}>
                            {isLoading ? 'Saving...' : (isEditing ? 'Update Item' : 'Add Item')}
                        </button>
                        <button type="button" className="btn-cancel" onClick={() => navigate('/dashboard')}>
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ItemForm;
