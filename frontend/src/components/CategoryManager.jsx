import React, { useState, useEffect } from 'react';
import api from '../services/api';

const CategoryManager = ({ onCategoryAdded }) => {
    const [name, setName] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/inventory/categories', { name });
            setMessage('✅ Categoría creada');
            setName('');
            if (onCategoryAdded) onCategoryAdded(); // Avisar al padre para recargar listas
        } catch (error) {
            setMessage('❌ Error: ' + (error.response?.data?.error || 'Desconocido'));
        }
    };

    return (
        <div style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '8px', marginBottom: '20px' }}>
            <h3>1. Nueva Categoría</h3>
            <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px' }}>
                <input
                    type="text"
                    placeholder="Ej: Electrónica"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    style={{ padding: '8px', flexGrow: 1 }}
                />
                <button type="submit" style={{ padding: '8px 15px', background: '#333', color: '#fff', border: 'none', cursor: 'pointer' }}>
                    Crear
                </button>
            </form>
            {message && <small>{message}</small>}
        </div>
    );
};

export default CategoryManager;