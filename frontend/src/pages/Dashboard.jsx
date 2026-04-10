import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import API from '../api/axios';
import './Dashboard.css';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchItems = async () => {
        try {
            const res = await API.get('/items');
            setItems(res.data);
        } catch (err) {
            console.error('Failed to fetch items', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchItems();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this item?')) return;

        try {
            await API.delete(`/items/${id}`);
            setItems(items.filter(item => item.id !== id));
        } catch (err) {
            console.error('Delete failed', err);
        }
    };

    if (loading) return <div className="loading">Loading...</div>;

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <div>
                    <h1>Dashboard</h1>
                    <p className="welcome-text">Welcome back, {user?.name}!</p>
                </div>
                <Link to="/items/new" className="btn-add">+ Add Item</Link>
            </div>

            {items.length === 0 ? (
                <div className="empty-state">
                    <p>No items yet. Start by adding one!</p>
                    <Link to="/items/new" className="btn-add">Create your first item</Link>
                </div>
            ) : (
                <div className="items-grid">
                    {items.map(item => (
                        <div key={item.id} className="item-card">
                            <h3>{item.title}</h3>
                            <p>{item.description || 'No description'}</p>
                            <div className="item-actions">
                                <Link to={`/items/edit/${item.id}`} className="btn-edit">Edit</Link>
                                <button onClick={() => handleDelete(item.id)} className="btn-delete">Delete</button>
                            </div>
                            <span className="item-date">
                                {new Date(item.created_at).toLocaleDateString()}
                            </span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Dashboard;
