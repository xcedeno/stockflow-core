import { useState } from 'react';
import CategoryManager from './components/CategoryManager';
import ProductManager from './components/ProductManager';
import POSSystem from './components/POSSystem'; // <--- Importar el nuevo componente

function App() {
  const [activeTab, setActiveTab] = useState('inventory'); // 'inventory' o 'pos'
  const [refresh, setRefresh] = useState(0);

  const triggerRefresh = () => setRefresh(prev => prev + 1);

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <header style={{ textAlign: 'center', marginBottom: '20px', borderBottom: '2px solid #333', paddingBottom: '20px' }}>
        <h1>📦 StockFlow ERP</h1>

        {/* Navegación Simple */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '15px' }}>
          <button
            onClick={() => setActiveTab('inventory')}
            style={{
              padding: '10px 20px',
              background: activeTab === 'inventory' ? '#333' : '#eee',
              color: activeTab === 'inventory' ? 'white' : 'black',
              border: 'none', borderRadius: '5px', cursor: 'pointer'
            }}
          >
            📝 Gestión de Inventario
          </button>
          <button
            onClick={() => setActiveTab('pos')}
            style={{
              padding: '10px 20px',
              background: activeTab === 'pos' ? '#007bff' : '#eee',
              color: activeTab === 'pos' ? 'white' : 'black',
              border: 'none', borderRadius: '5px', cursor: 'pointer'
            }}
          >
            🛒 Punto de Venta (Caja)
          </button>
        </div>
      </header>

      {/* Renderizado Condicional */}
      {activeTab === 'inventory' ? (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '30px' }}>
          <div>
            <CategoryManager onCategoryAdded={triggerRefresh} />
          </div>
          <div>
            <ProductManager refreshTrigger={refresh} />
          </div>
        </div>
      ) : (
        <POSSystem />
      )}
    </div>
  );
}

export default App;