import React, { useState, useEffect } from 'react';

const PostCard = ({ item, addToCart }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [comment, setComment] = useState('');
  const [reviews, setReviews] = useState([]);
  
  // localStorage-дан жүйеге кірген қолданушыны алу
  const [currentUser, setCurrentUser] = useState(null);

  // Әр жолы модальді терезе ашылғанда қолданушының статус-ын жаңартып отыру
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    setCurrentUser(user);
  }, [isOpen]);

  // СЕНІҢ ЖАҢА API СІЛТЕМЕҢ (Скриншот бойынша)
 const API_URL = 'https://abd0111c6f577bae.mokky.dev/comments';
  // 1. ПІКІРЛЕРДІ СЕРВЕРДЕН АЛУ
  useEffect(() => {
    if (isOpen) {
      // Осы тауарға қатысты пікірлерді ғана сүзіп алу
      fetch(`${API_URL}?productId=${item.id}`)
        .then(res => res.json())
        .then(data => setReviews(data.reverse()))
        .catch(err => console.error("Пікірлерді жүктеу қатесі:", err));
    }
  }, [isOpen, item.id]);

  // 2. ЖАҢА ПІКІРДІ СЕРВЕРГЕ ЖІБЕРУ
  const handleAddComment = async (e) => {
    e.preventDefault();

    if (!currentUser) {
      alert("Пікір қалдыру үшін алдымен жүйеге кіріңіз!");
      return;
    }

    if (!comment.trim()) return;

    const newReview = { 
      productId: item.id, 
      userName: currentUser.name, // Тіркелген адамның аты
      text: comment,
      date: new Date().toLocaleString()
    };

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newReview)
      });
      
      if (response.ok) {
        const savedReview = await response.json();
        setReviews([savedReview, ...reviews]); // Жаңа пікірді тізімнің басына қосу
        setComment(''); // Инпутты тазалау
      }
    } catch (err) {
      alert("Сервермен байланыс үзілді!");
    }
  };

  return (
    <>
      {/* ТАУАР КАРТОЧКАСЫ */}
      <div className="product-card" onClick={() => setIsOpen(true)} style={{
        backgroundColor: '#fff', borderRadius: '20px', padding: '20px', textAlign: 'center',
        boxShadow: '0 10px 20px rgba(0,0,0,0.05)', cursor: 'pointer', transition: '0.3s'
      }}>
        <img src={item.img} alt={item.name} style={{ width: '100%', borderRadius: '15px' }} />
        <h3 style={{ fontSize: '1.1rem', margin: '10px 0' }}>{item.name}</h3>
        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#00a651' }}>{item.price} ₸</div>
      </div>

      {/* МОДАЛЬДІ ТЕРЕЗЕ */}
      {isOpen && (
        <div className="modal-overlay" onClick={() => setIsOpen(false)} style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex', justifyContent: 'center', 
          alignItems: 'center', zIndex: 2000, backdropFilter: 'blur(5px)'
        }}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{
            backgroundColor: 'white', padding: '30px', borderRadius: '25px', width: '90%', 
            maxWidth: '500px', maxHeight: '85vh', overflowY: 'auto', position: 'relative'
          }}>
            <button onClick={() => setIsOpen(false)} style={{ position: 'absolute', top: '15px', right: '15px', border: 'none', background: '#f0f0f0', borderRadius: '50%', width: '35px', height: '35px', cursor: 'pointer' }}>&times;</button>
            
            <img src={item.img} alt={item.name} style={{ width: '100%', borderRadius: '15px' }} />
            <h2 style={{ margin: '15px 0' }}>{item.name}</h2>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#00a651', marginBottom: '20px' }}>{item.price} ₸</div>

            <button 
              onClick={() => { addToCart(item); setIsOpen(false); }} 
              style={{
                width: '100%', padding: '15px', backgroundColor: '#00a651', color: 'white',
                border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', marginBottom: '25px'
              }}
            >
              Себетке қосу
            </button>

            {/* ПІКІРЛЕР БӨЛІМІ */}
            <div style={{ borderTop: '2px solid #f5f5f5', paddingTop: '20px' }}>
              <h4 style={{ marginBottom: '15px' }}>💬 Пікірлер ({reviews.length})</h4>
              
              <form onSubmit={handleAddComment} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                <input 
                  type="text" 
                  value={comment} 
                  onChange={(e) => setComment(e.target.value)}
                  placeholder={currentUser ? `${currentUser.name} ретінде пікір жазу...` : "Пікір жазу үшін кіріңіз..."} 
                  style={{ flex: 1, padding: '12px', borderRadius: '10px', border: '1px solid #ddd', outline: 'none' }}
                />
                <button type="submit" style={{ backgroundColor: '#00a651', color: 'white', border: 'none', borderRadius: '10px', padding: '0 20px', cursor: 'pointer', fontWeight: 'bold' }}>Жіберу</button>
              </form>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {reviews.length === 0 ? <p style={{ color: '#999', fontSize: '14px' }}>Әзірге пікір жоқ...</p> : 
                  reviews.map((rev) => (
                    <div key={rev.id} style={{ backgroundColor: '#f9f9f9', padding: '12px', borderRadius: '12px', fontSize: '14px', border: '1px solid #f0f0f0' }}>
                      <div style={{ fontWeight: 'bold', marginBottom: '4px', color: '#00a651' }}>
                        {rev.userName || 'Қолданушы'}:
                      </div>
                      <div style={{ color: '#333', marginBottom: '4px' }}>{rev.text}</div>
                      <div style={{ fontSize: '11px', color: '#999' }}>{rev.date}</div>
                    </div>
                  ))
                }
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default PostCard;