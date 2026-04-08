import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { PurchaseProvider } from './context/PurchaseContext';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import PaymentMethod from './pages/PaymentMethod';
import Invoice from './pages/Invoice';

function App() {
  return (
    <BrowserRouter>
      <PurchaseProvider>
        <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-50 flex items-center justify-center">
          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/payment" element={<PaymentMethod />} />
            <Route path="/invoice" element={<Invoice />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </PurchaseProvider>
    </BrowserRouter>
  );
}

export default App;
