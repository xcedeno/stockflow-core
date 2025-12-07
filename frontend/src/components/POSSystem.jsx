import React, { useState, useEffect } from 'react';
import api from '../services/api';

const POSSystem = () => {
    const [products, setProducts] = useState([]);
    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(false);

    // NUEVO: Estado para guardar la última factura generada
    const [lastInvoice, setLastInvoice] = useState(null);

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
            const res = await api.get('/inventory/products');
            setProducts(res.data.filter(p => p.stock > 0));
        } catch (error) {
            console.error("Error cargando inventario");
        }
    };

    const addToCart = (product) => {
        setLastInvoice(null); // Limpiar factura anterior si empieza nueva venta
        const existingItem = cart.find(item => item.product_id === product.id);

        if (existingItem) {
            if (existingItem.quantity + 1 > product.stock) {
                alert("¡No hay suficiente stock!");
                return;
            }
            setCart(cart.map(item =>
                item.product_id === product.id
                    ? { ...item, quantity: item.quantity + 1, subtotal: (item.quantity + 1) * item.price }
                    : item
            ));
        } else {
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
                user_id: 1,
                client_id: null,
                items: cart.map(item => ({
                    product_id: item.product_id,
                    quantity: item.quantity
                }))
            };

            const response = await api.post('/sales/invoices', payload);

            // NUEVO: Guardamos los datos de la factura creada
            setLastInvoice({
                id: response.data.invoice_id,
                code: response.data.code
            });

            alert(`✅ Venta Exitosa! Ticket: ${response.data.code}`);

            setCart([]);
            loadProducts();
        } catch (error) {
            alert("Error: " + (error.response?.data?.error || error.message));
        } finally {
            setLoading(false);
        }
    };

    // Función para descargar
    const downloadPDF = () => {
        if (!lastInvoice) return;
        // Abrir en nueva pestaña
        window.open(`http://localhost:5000/api/sales/invoices/${lastInvoice.id}/pdf`, '_blank');
    };

    const grandTotal = cart.reduce((sum, item) => sum + item.subtotal, 0);

    return (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', height: '500px' }}>

            {/* IZQUIERDA: Catálogo */}
            <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '10px', overflowY: 'auto' }}>
                <h3 style={{ borderBottom: '2px solid #333', paddingBottom: '5px' }}>🔍 Productos</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '10px' }}>
                    {products.map(p => (
                        <div
                            key={p.id}
                            onClick={() => addToCart(p)}
                            style={{
                                border: '1px solid #eee', padding: '10px', borderRadius: '5px',
                                cursor: 'pointer', backgroundColor: '#fff', boxShadow: '0 2px 5px rgba(0,0,0,0.05)'
                            }}
                        >
                            <div style={{ fontWeight: 'bold' }}>{p.name}</div>
                            <div style={{ color: '#666', fontSize: '0.8em' }}>Stock: {p.stock}</div>
                            <div style={{ color: 'green', marginTop: '5px' }}>${p.price}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* DERECHA: Ticket */}
            <div style={{ border: '1px solid #333', borderRadius: '8px', padding: '15px', display: 'flex', flexDirection: 'column', backgroundColor: '#f9f9f9' }}>
                <h3 style={{ textAlign: 'center', margin: '0 0 15px 0' }}>🧾 Ticket de Venta</h3>

                {/* SI HAY UNA VENTA RECIENTE, MOSTRAMOS EL BOTÓN DE DESCARGA */}
                {lastInvoice ? (
                    <div style={{ backgroundColor: '#d4edda', color: '#155724', padding: '15px', borderRadius: '5px', textAlign: 'center', marginBottom: '15px' }}>
                        <p style={{ margin: '0 0 10px 0', fontWeight: 'bold' }}>¡Venta {lastInvoice.code} procesada!</p>
                        <button
                            onClick={downloadPDF}
                            style={{ padding: '10px 20px', backgroundColor: '#155724', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                        >
                            ⬇️ Descargar PDF
                        </button>
                        <button
                            onClick={() => setLastInvoice(null)}
                            style={{ display: 'block', margin: '10px auto 0', background: 'none', border: 'none', color: '#666', textDecoration: 'underline', cursor: 'pointer' }}
                        >
                            Nueva Venta
                        </button>
                    </div>
                ) : (
                    <>
                        <div style={{ flexGrow: 1, overflowY: 'auto' }}>
                            {/* ... (Tabla del carrito igual que antes) ... */}
                            {cart.length === 0 ? (
                                <p style={{ textAlign: 'center', color: '#999' }}>Carrito vacío...</p>
                            ) : (
                                <table style={{ width: '100%', fontSize: '0.9em' }}>
                                    <tbody>
                                        {cart.map((item, index) => (
                                            <tr key={index} style={{ borderBottom: '1px solid #eee' }}>
                                                <td>{item.quantity}</td>
                                                <td>{item.name}</td>
                                                <td>${item.subtotal.toFixed(2)}</td>
                                                <td onClick={() => removeFromCart(index)} style={{ color: 'red', cursor: 'pointer' }}>X</td>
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
                    </>
                )}
            </div>
        </div>
    );
};

export default POSSystem;