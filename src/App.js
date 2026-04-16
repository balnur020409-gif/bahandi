import React, { useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Header from './components/Header';
import PostList from './components/PostList';
import Footer from './components/Footer';
import OrderForm from './components/OrderForm';
import './assets/styles/style.css';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrderFormOpen, setIsOrderFormOpen] = useState(false);

  // ТАУАР ҚОСУ
  const addToCart = (product) => {
    const exist = cartItems.find((x) => x.id === product.id);
    if (exist) {
      setCartItems(
        cartItems.map((x) =>
          x.id === product.id ? { ...exist, qty: exist.qty + 1 } : x
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, qty: 1 }]);
    }
  };

  // ТАУАР ӨШІРУ
  const removeFromCart = (product) => {
    const exist = cartItems.find((x) => x.id === product.id);
    if (exist.qty === 1) {
      setCartItems(cartItems.filter((x) => x.id !== product.id));
    } else {
      setCartItems(
        cartItems.map((x) =>
          x.id === product.id ? { ...exist, qty: exist.qty - 1 } : x
        )
      );
    }
  };

  // ТАПСЫРЫС БЕРУ БАТЫРМАСЫН БАСҚАНДА
  const handleOrderClick = () => {
    setIsCartOpen(false);
    setIsOrderFormOpen(true);
  };

  // ТАПСЫРЫС СӘТТІ ӨТКЕНДЕ
  const handleOrderSuccess = () => {
    setCartItems([]); // Себетті тазалау
    setIsOrderFormOpen(false);
    alert("Тапсырыс сәтті қабылданды! Жақында менеджер хабарласады.");
  };

  return (
    <Router>
      <div className="App">
        <Header 
          cartCount={cartItems.reduce((acc, curr) => acc + curr.qty, 0)} 
          onCartClick={() => setIsCartOpen(true)} 
        />
        
        <main>
          <PostList addToCart={addToCart} />
        </main>

        {/* СЕБЕТ ТЕРЕЗЕСІ */}
        {isCartOpen && (
          <div className="modal-overlay">
            <div className="cart-modal">
              <div className="modal-header">
                <h2>Себет</h2>
                <button className="close-btn" onClick={() => setIsCartOpen(false)}>&times;</button>
              </div>
              
              <div className="cart-items-list">
                {cartItems.length === 0 ? (
                  <p className="empty-msg">Себет бос</p>
                ) : (
                  cartItems.map((item) => (
                    <div key={item.id} className="cart-item">
                      <img src={item.img} alt={item.name} className="cart-item-img" />
                      <div className="cart-item-info">
                        <h4>{item.name}</h4>
                        <span>{item.qty} дана × {item.price} ₸</span>
                      </div>
                      <button className="delete-btn" onClick={() => removeFromCart(item)}>Өшіру</button>
                    </div>
                  ))
                )}
              </div>

              {cartItems.length > 0 && (
                <div className="modal-footer">
                  <button 
                    className="order-btn" 
                    style={{ 
                      backgroundColor: '#00a651', 
                      color: 'white',
                      width: '100%',
                      padding: '15px',
                      border: 'none',
                      borderRadius: '12px',
                      fontSize: '18px',
                      fontWeight: 'bold',
                      cursor: 'pointer'
                    }}
                    onClick={handleOrderClick}
                  >
                    Тапсырыс беру
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ТӨЛЕМ ФОРМАСЫ */}
        {isOrderFormOpen && (
          <OrderForm 
            totalPrice={cartItems.reduce((sum, item) => sum + (parseInt(item.price.toString().replace(/\s/g, '')) * item.qty), 0)}
            onClose={() => setIsOrderFormOpen(false)}
            onSuccess={handleOrderSuccess}
          />
        )}

        <Footer />
      </div>
    </Router>
  );
}

export default App;