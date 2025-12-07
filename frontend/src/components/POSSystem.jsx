import React, { useState, useEffect } from 'react';
import api from '../services/api';

const POSSystem = () => {
    const [products, setProducts] = useState([]);
    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(false);

    // Cargar productos al iniciar
    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
            const res = await api.get('/inventory/products');
            // Solo mostramos productos con stock > 0
            setProducts(res.data.filter(p => p.stock > 0));
        } catch (error) {
            console.error("Error cargando inventario");
        }
    };

    const addToCart = (product) => {
        // Verificar si ya está en el carrito
        const existingItem = cart.find(item => item.product_id === product.id);

        if (existingItem) {
            // Si ya existe, validamos que no supere el stock real
            if (existingItem.quantity + 1 > product.stock) {
                alert("¡No hay suficiente stock!");
                return;
            }
            // Actualizamos la cantidad
            setCart(cart.map(item =>
                item.product_id === product.id
                    ? { ...item, quantity: item.quantity + 1, subtotal: (item.quantity + 1) * item.price }
                    : item
            ));
        } else {
            // Si no existe, lo agregamos
            setCart([...cart, {
                product_id: product.id,
                name: product.name,
                price: product.price,
                quantity: 1,
                subtotal: product.price
            }]);
        }
    };

    const removeFromCart = (index) => {
        const newCart = [...cart];
        newCart.splice(index, 1);
        setCart(newCart);
    };

    const processSale = async () => {
        if (cart.length === 0) return;
        setLoading(true);

        try {
            const payload = {
                user_id: 1, // Por ahora hardcodeado, luego vendrá del AuthContext
                client_id: null, // Consumidor final
                items: cart.map(item => ({
                    product_id: item.product_id,
                    quantity: item.quantity
                }))
            };

            const response = await api.post('/sales/invoices', payload);
            alert(`✅ Venta Exitosa! Ticket: ${response.data.code}`);

            setCart([]); // Limpiar carrito
            loadProducts(); // Recargar stock actualizado
        } catch (error) {
            alert("Error: " + (error.response?.data?.error || error.message));
        } finally {
            setLoading(false);
        }
    };

    // Calcular Total General
    const grandTotal = cart.reduce((sum, item) => sum + item.subtotal, 0);

    return (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', height: '500px' }}>

            {/* IZQUIERDA: Catálogo de Productos */}
            <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '10px', overflowY: 'auto' }}>
                <h3 style={{ borderBottom: '2px solid #333', paddingBottom: '5px' }}>🔍 Productos Disponibles</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '10px' }}>
                    {products.map(p => (
                        <div
                            key={p.id}
                            onClick={() => addToCart(p)}
                            style={{
                                border: '1px solid #eee', padding: '10px', borderRadius: '5px',
                                cursor: 'pointer', backgroundColor: '#fff', boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
                                transition: 'transform 0.1s'
                            }}
                            onMouseOver={e => e.currentTarget.style.transform = 'scale(1.02)'}
                            onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                        >
                            <div style={{ fontWeight: 'bold' }}>{p.name}</div>
                            <div style={{ color: '#666', fontSize: '0.8em' }}>Stock: {p.stock}</div>
                            <div style={{ color: 'green', marginTop: '5px' }}>${p.price}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* DERECHA: Ticket de Venta */}
            <div style={{ border: '1px solid #333', borderRadius: '8px', padding: '15px', display: 'flex', flexDirection: 'column', backgroundColor: '#f9f9f9' }}>
                <h3 style={{ textAlign: 'center', margin: '0 0 15px 0' }}>🧾 Ticket de Venta</h3>

                <div style={{ flexGrow: 1, overflowY: 'auto' }}>
                    {cart.length === 0 ? (
                        <p style={{ textAlign: 'center', color: '#999', fontStyle: 'italic' }}>Carrito vacío...</p>
                    ) : (
                        <table style={{ width: '100%', fontSize: '0.9em' }}>
                            <thead>
                                <tr style={{ textAlign: 'left', borderBottom: '1px solid #ddd' }}>
                                    <th>Cant</th>
                                    <th>Item</th>
                                    <th>Total</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {cart.map((item, index) => (
                                    <tr key={index} style={{ borderBottom: '1px solid #eee' }}>
                                        <td>{item.quantity}</td>
                                        <td>{item.name}</td>
                                        <td>${item.subtotal.toFixed(2)}</td>
                                        <td
                                            onClick={() => removeFromCart(index)}
                                            style={{ color: 'red', cursor: 'pointer', fontWeight: 'bold' }}
                                        >
                                            X
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>

                <div style={{ marginTop: '20px', borderTop: '2px solid #333', paddingTop: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2em', fontWeight: 'bold' }}>
                        <span>TOTAL:</span>
                        <span>${grandTotal.toFixed(2)}</span>
                    </div>

                    <button
                        onClick={processSale}
                        disabled={loading || cart.length === 0}
                        style={{
                            width: '100%', marginTop: '15px', padding: '15px',
                            backgroundColor: cart.length > 0 ? '#28a745' : '#ccc',
                            color: 'white', border: 'none', borderRadius: '5px',
                            fontSize: '1.1em', cursor: cart.length > 0 ? 'pointer' : 'not-allowed'
                        }}
                    >
                        {loading ? 'Procesando...' : '💰 COBRAR'}
                    </button>
                </div>
            </div>

        </div>
    );
};

export default POSSystem;