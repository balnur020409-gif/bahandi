import React, { useState, useEffect } from 'react';
import Auth from './Auth'; 

const Header = ({ cartCount, onCartClick }) => {
  const [user, setUser] = useState(null);
  const [showAuth, setShowAuth] = useState(false);

  // Жүйеге кірген пайдаланушыны тексеру
  useEffect(() => {
    const checkUser = () => {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      } else {
        setUser(null);
      }
    };

    checkUser();
    // Басқа терезелерде өзгеріс болса (logout сияқты), осы жерде де жаңартылады
    window.addEventListener('storage', checkUser);
    return () => window.removeEventListener('storage', checkUser);
  }, []);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setShowAuth(false);
  };

  const handleLogout = () => {
    if (window.confirm("Жүйеден шыққыңыз келе ме?")) {
      localStorage.removeItem('user');
      localStorage.removeItem('token');
      setUser(null);
      // Бетті толық жаңартудың орнына жай ғана күйді (state) өзгерту тиімдірек
      // Бірақ себет тазаруы керек болса, келесі жолды қалдырыңыз:
      window.location.reload();
    }
  };

  return (
    <>
      <header style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '12px 5%',
        backgroundColor: '#fff',
        boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
        position: 'sticky',
        top: 0,
        zIndex: 1000
      }}>
        {/* ЛОГОТИП */}
        <div className="logo" onClick={() => window.scrollTo(0,0)} style={{ 
          fontSize: '26px', 
          fontWeight: '900', 
          color: '#00a651',
          letterSpacing: '1px',
          cursor: 'pointer'
        }}>
          BAHANDI
        </div>
        
        <div className="nav-right" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          
          {/* ПАЙДАЛАНУШЫ БӨЛІМІ */}
          <div className="user-section">
            {user ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', backgroundColor: '#f9f9f9', padding: '5px 15px', borderRadius: '20px' }}>
                <span style={{ fontSize: '14px', color: '#444' }}>
                  👋 <span style={{ fontWeight: 'bold', color: '#00a651' }}>{user.name}</span>
                </span>
                <button 
                  onClick={handleLogout}
                  style={{
                    background: '#fff',
                    border: '1px solid #ff4d4f',
                    color: '#ff4d4f',
                    padding: '4px 10px',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    transition: '0.2s'
                  }}
                  onMouseOver={(e) => { e.target.style.background = '#ff4d4f'; e.target.style.color = '#fff'; }}
                  onMouseOut={(e) => { e.target.style.background = '#fff'; e.target.style.color = '#ff4d4f'; }}
                >
                  Шығу
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setShowAuth(true)}
                style={{
                  backgroundColor: '#f5f5f5',
                  color: '#333',
                  border: 'none',
                  padding: '10px 22px',
                  borderRadius: '20px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: '0.3s'
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = '#e0e0e0'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#f5f5f5'}
              >
                Кіру
              </button>
            )}
          </div>

          {/* СЕБЕТ БАТЫРМАСЫ */}
          <button 
            className="cart-btn" 
            onClick={onCartClick}
            style={{
              backgroundColor: '#00a651',
              color: 'white',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '20px',
              fontWeight: 'bold',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: '0 4px 6px rgba(0, 166, 81, 0.2)',
              transition: '0.3s'
            }}
            onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
          >
            Корзина 
            <span style={{ 
              backgroundColor: 'white', 
              color: '#00a651', 
              borderRadius: '50%', 
              padding: '2px 7px',
              fontSize: '13px',
              fontWeight: '800'
            }}>
              {cartCount}
            </span>
          </button>
        </div>
      </header>

      {/* АВТОРИЗАЦИЯ МОДАЛЬДІ ТЕРЕЗЕСІ */}
      {showAuth && (
        <Auth 
          onLogin={handleLoginSuccess} 
          onClose={() => setShowAuth(false)} 
        />
      )}
    </>
  );
};

export default Header;