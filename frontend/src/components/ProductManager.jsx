import React, { useState, useEffect } from 'react';
import api from '../services/api';

const ProductManager = ({ refreshTrigger }) => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    // Estado del formulario
    const [newItem, setNewItem] = useState({ sku: '', name: '', price: '', stock: '', category_id: '' });

    // Cargar datos al iniciar o cuando cambie el "trigger"
    useEffect(() => {
        fetchData();
    }, [refreshTrigger]);

    const fetchData = async () => {
        try {
            const [prodRes, catRes] = await Promise.all([
                api.get('/inventory/products'),
                api.get('/inventory/categories')
            ]);
            setProducts(prodRes.data);
            setCategories(catRes.data);
        } catch (error) {
            console.error("Error cargando datos", error);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await api.post('/inventory/products', newItem);
            alert('Producto Creado!');
            setNewItem({ sku: '', name: '', price: '', stock: '', category_id: '' }); // Limpiar
            fetchData(); // Recargar tabla
        } catch (error) {
            alert('Error: ' + (error.response?.data?.error || error.message));
        }
    };

    return (
        <div>
            {/* Formulario de Creación */}
            <div style={{ padding: '20px', backgroundColor: '#f4f4f4', borderRadius: '8px', marginBottom: '20px' }}>
                <h3>2. Registrar Producto</h3>
                <form onSubmit={handleCreate} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <input placeholder="SKU (Código)" value={newItem.sku} onChange={e => setNewItem({ ...newItem, sku: e.target.value })} required />
                    <input placeholder="Nombre" value={newItem.name} onChange={e => setNewItem({ ...newItem, name: e.target.value })} required />
                    <input type="number" placeholder="Precio ($)" value={newItem.price} onChange={e => setNewItem({ ...newItem, price: e.target.value })} required />
                    <input type="number" placeholder="Stock Inicial" value={newItem.stock} onChange={e => setNewItem({ ...newItem, stock: e.target.value })} required />

                    <select value={newItem.category_id} onChange={e => setNewItem({ ...newItem, category_id: e.target.value })} required style={{ padding: '8px' }}>
                        <option value="">-- Selecciona Categoría --</option>
                        {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>

                    <button type="submit" style={{ gridColumn: 'span 2', background: '#007bff', color: 'white', padding: '10px', border: 'none', cursor: 'pointer' }}>
                        Guardar Producto
                    </button>
                </form>
            </div>

            {/* Tabla de Listado */}
            <h3>📦 Inventario Actual</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
                <thead>
                    <tr style={{ background: '#333', color: 'white', textAlign: 'left' }}>
                        <th style={{ padding: '10px' }}>SKU</th>
                        <th>Producto</th>
                        <th>Categoría</th>
                        <th>Precio</th>
                        <th>Stock</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(p => (
                        <tr key={p.id} style={{ borderBottom: '1px solid #ccc' }}>
                            <td style={{ padding: '8px' }}>{p.sku}</td>
                            <td>{p.name}</td>
                            <td><span style={{ background: '#eee', padding: '2px 6px', borderRadius: '4px', fontSize: '0.8em' }}>{p.category}</span></td>
                            <td style={{ color: 'green', fontWeight: 'bold' }}>${p.price}</td>
                            <td>{p.stock}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ProductManager;
