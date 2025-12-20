import 'bootstrap/dist/css/bootstrap.min.css';
import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeScreen from './screens/HomeScreen';
import DetailScreen from './screens/DetailScreen';
import AboutScreen from './screens/AboutScreen';
import CartScreen from './screens/CartScreen';
import AddProductModal from './components/AddProductModal';
import apiService from './services/apiService';
import './components/theme.css';
import { Toast, ToastContainer } from 'react-bootstrap';

function App() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAddProductModal, setShowAddProductModal] = useState(false);
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('mr_mango_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [toast, setToast] = useState({ show: false, message: '' });
  useEffect(() => {
    const loadInitialProducts = async () => {
      try {
        const response = await apiService.getAllProducts();
        setProducts(response.data);
      } catch (error) {
        console.error('Error loading initial products:', error);
      }
    };
    loadInitialProducts();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('mr_mango_cart', JSON.stringify(cart));
    } catch {}
  }, [cart]);

  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
    setCurrentScreen('detail');
  };

  const handleBackToHome = () => {
    setCurrentScreen('home');
    setSelectedProduct(null);
  };

  const handleGoToAbout = () => {
    setCurrentScreen('about');
  };

  const handleAdminClick = () => {
    setShowAddProductModal(true);
  };

  const handleProductAdded = async (newProduct) => {
    if (newProduct) {
      setProducts(prevProducts => [...prevProducts, newProduct]);
      setToast({ show: true, message: `Product created: ${newProduct.name}` });
    } else {
      try {
        const response = await apiService.getAllProducts();
        setProducts(response.data);
        setToast({ show: true, message: 'Product created' });
      } catch (error) {
        console.error('Error refreshing products:', error);
      }
    }
  };

  const addToCart = (item) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (ci) => ci.id === item.id && ci.size === item.size
      );
      if (existingIdx >= 0) {
        const next = [...prev];
        next[existingIdx] = {
          ...next[existingIdx],
          quantity: next[existingIdx].quantity + item.quantity
        };
        return next;
      }
      return [...prev, item];
    });
    setToast({ show: true, message: `Added ${item.name} (${item.size}) to cart` });
  };

  const updateCartQty = (idx, qty) => {
    setCart((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], quantity: Math.max(1, qty) };
      return next;
    });
  };

  const removeFromCart = (idx) => {
    setCart((prev) => prev.filter((_, i) => i !== idx));
  };

  const clearCart = () => setCart([]);

  const goToCart = () => setCurrentScreen('cart');

  const handleToastClose = () => setToast({ show: false, message: '' });

  const handleDeleteProduct = async (productId) => {
    try {
      const resp = await apiService.deleteProduct(productId, 'mr_mango_admin_2025');
      setProducts(prev => prev.filter(p => p.id !== productId));
      setToast({ show: true, message: 'Product deleted' });
      setCurrentScreen('home');
    } catch (e) {
      console.error('Failed to delete product:', e);
      setToast({ show: true, message: 'Failed to delete product' });
    }
  };

  const handleAdminLogin = () => {
    if (isAdmin) {
      // Logout
      setIsAdmin(false);
      setShowAddProductModal(false);
      return;
    }

    const adminKey = prompt('Enter admin verification key:');
    if (adminKey === 'mr_mango_admin_2025') {
      setIsAdmin(true);
      alert('✅ Admin access granted!');
    } else if (adminKey !== null) {
      alert('❌ Invalid verification key. Access denied.');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header 
        onAboutClick={handleGoToAbout} 
        onHomeClick={handleBackToHome}
        onAdminClick={handleAdminClick}
        onCartClick={goToCart}
        isAdmin={isAdmin}
        cartCount={cart.reduce((sum, i) => sum + i.quantity, 0)}
      />
      
      <div style={{ flex: 1 }}>
        {currentScreen === 'home' ? (
          <HomeScreen 
            onSelectProduct={handleSelectProduct}
            onAddToCart={addToCart}
            productsFromApp={products}
          />
        ) : currentScreen === 'detail' ? (
          <DetailScreen 
            product={selectedProduct} 
            onBack={handleBackToHome} 
            onAddToCart={addToCart}
            isAdmin={isAdmin}
            onDeleteProduct={handleDeleteProduct}
          />
        ) : currentScreen === 'about' ? (
          <AboutScreen />
        ) : currentScreen === 'cart' ? (
          <CartScreen 
            items={cart}
            onBack={handleBackToHome}
            onQtyChange={updateCartQty}
            onRemove={removeFromCart}
            onClear={clearCart}
          />
        ) : null}
      </div>

      {/* Add Product Modal */}
      <AddProductModal 
        show={showAddProductModal} 
        onHide={() => setShowAddProductModal(false)}
        onProductAdded={handleProductAdded}
      />

      <Footer />

      {/* Toast Notifications */}
      <ToastContainer position="bottom-end" className="p-3">
        <Toast bg="light" onClose={handleToastClose} show={toast.show} delay={2000} autohide>
          <Toast.Body>{toast.message}</Toast.Body>
        </Toast>
      </ToastContainer>

      {/* Admin Login/Logout Button */}
      <div style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 999 }}>
        <button
          onClick={handleAdminLogin}
          style={{
            background: isAdmin ? '#4CAF50' : '#FF9500',
            color: 'white',
            border: 'none',
            padding: '10px 15px',
            borderRadius: '50px',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '0.9em',
            transition: 'background 0.3s'
          }}
          title={isAdmin ? 'Click to logout' : 'Click to login as admin'}
        >
          {isAdmin ? '🔐 Logout' : '🔓 Admin Login'}
        </button>
      </div>
    </div>
  );
}

export default App;
