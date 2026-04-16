import React, { useState } from 'react';

const Auth = ({ onLogin, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  
  // Сенің Mokky API сілтемең
  const BASE_URL = 'https://abd0111c6f577bae.mokky.dev';

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Кіру үшін /auth, тіркелу үшін /register қолданылады
    const endpoint = isLogin ? '/auth' : '/register';
    
    try {
      const response = await fetch(`${BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        // Mokky табысты өткенде пайдаланушы деректерін және токенді қайтарады
        const userData = data.data || data; 
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('token', data.token); // Кейінірек тексеру үшін қажет болады
        
        onLogin(userData);
        if (onClose) onClose();
        alert(isLogin ? "Қош келдіңіз!" : "Тіркелу сәтті аяқталды!");
      } else {
        alert(data.message || "Қате орын алды. Деректерді тексеріңіз.");
      }
    } catch (err) {
      console.error("Auth error:", err);
      alert("Сервермен байланыс орнату мүмкін болмады.");
    }
  };

  return (
    <div className="auth-overlay" style={{
      position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
      backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', 
      alignItems: 'center', zIndex: 3000
    }}>
      <div className="auth-container" style={{ 
        backgroundColor: 'white', padding: '30px', borderRadius: '20px', 
        width: '90%', maxWidth: '400px', position: 'relative' 
      }}>
        {onClose && (
          <button onClick={onClose} style={{ position: 'absolute', top: '15px', right: '15px', border: 'none', background: 'none', fontSize: '20px', cursor: 'pointer' }}>&times;</button>
        )}
        
        <h2 style={{ color: '#00a651', marginBottom: '20px' }}>{isLogin ? "Кіру" : "Тіркелу"}</h2>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {!isLogin && (
            <input 
              type="text" placeholder="Атыңыз" required 
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              style={{ padding: '12px', borderRadius: '10px', border: '1px solid #ddd', outline: 'none' }}
            />
          )}
          <input 
            type="email" placeholder="Email" required 
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            style={{ padding: '12px', borderRadius: '10px', border: '1px solid #ddd', outline: 'none' }}
          />
          <input 
            type="password" placeholder="Құпия сөз" required 
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            style={{ padding: '12px', borderRadius: '10px', border: '1px solid #ddd', outline: 'none' }}
          />
          <button type="submit" style={{ 
            backgroundColor: '#00a651', color: 'white', padding: '12px', 
            border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px' 
          }}>
            {isLogin ? "Жүйеге кіру" : "Тіркелуді аяқтау"}
          </button>
        </form>
        
        <p onClick={() => setIsLogin(!isLogin)} style={{ cursor: 'pointer', color: '#666', marginTop: '20px', fontSize: '14px' }}>
          {isLogin ? "Аккаунтыңыз жоқ па? " : "Аккаунтыңыз бар ма? "}
          <span style={{ color: '#00a651', fontWeight: 'bold' }}>{isLogin ? "Тіркелу" : "Кіру"}</span>
        </p>
      </div>
    </div>
  );
};

export default Auth;