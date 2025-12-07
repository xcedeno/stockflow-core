import { useState } from 'react';
import CategoryManager from './components/CategoryManager.jsx';
import ProductManager from './components/ProductManager.jsx';

function App() {
  // Estado simple para forzar recargas cuando se crea algo nuevo
  const [refresh, setRefresh] = useState(0);

  const triggerRefresh = () => setRefresh(prev => prev + 1);

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <header style={{ textAlign: 'center', marginBottom: '30px', borderBottom: '2px solid #333', paddingBottom: '20px' }}>
        <h1>📦 StockFlow ERP</h1>
        <p>Panel de Control de Inventario</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '30px' }}>
        {/* Columna Izquierda: Categorías */}
        <div>
          <CategoryManager onCategoryAdded={triggerRefresh} />

          <div style={{ background: '#eeffff', padding: '15px', borderRadius: '8px' }}>
            <h4>💡 Tip Rápido</h4>
            <p style={{ fontSize: '0.9em' }}>
              Asegúrate de crear al menos una categoría antes de intentar registrar productos.
            </p>
          </div>
        </div>

        {/* Columna Derecha: Productos */}
        <div>
          <ProductManager refreshTrigger={refresh} />
        </div>
      </div>
    </div>
  );
}

export default App;