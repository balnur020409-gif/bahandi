import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import PostCard from './PostCard';

const PostList = ({ addToCart }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const categoryMap = {
    'burgers': 'Бургеры',
    'drinks': 'Напитки',
    'combo': 'Комбо'
  };

  const getCategoryFromUrl = () => {
    const queryParams = new URLSearchParams(location.search);
    const categoryFromUrl = queryParams.get('category');
    return Object.keys(categoryMap).find(key => key === categoryFromUrl) 
      ? categoryMap[categoryFromUrl] 
      : 'Бургеры';
  };

  const [category, setCategory] = useState(getCategoryFromUrl());

  useEffect(() => {
    setCategory(getCategoryFromUrl());
  }, [location.search]);

  const handleCategoryChange = (catName) => {
    const slug = Object.keys(categoryMap).find(key => categoryMap[key] === catName);
    navigate(`?category=${slug}`); 
  };

  const menuData = {
    'Бургеры': [
      { id: 1, name: 'Бургер говядина', price: '1 650', desc: 'Классикалық сиыр етімен', img: 'https://bahandi.kz/netcat_files/22/64/burger_beef_550x550.jpg' },
      { id: 2, name: 'Бургер курица', price: '1 500', desc: 'Тауық етінен жасалған', img: 'https://bahandi.kz/netcat_files/22/64/burger_chicken_550x550.jpg' },
      { id: 3, name: 'Бургер говядина х2', price: '2 250', desc: 'Екі есе етімен', img: 'https://bahandi.kz/netcat_files/22/64/burger_beef_x2_550x550.jpg' }
    ],
    'Напитки': [
      { id: 101, name: 'Coca-Cola 0.5', price: '500', desc: 'Салқын сусын', img: 'https://th.bing.com/th/id/OIP.2Hv1viGd3h_YQ9vdx5Un_gAAAA?w=197&h=197&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3' },
      { id: 102, name: 'Fanta 0.5', price: '500', desc: 'Апельсин дәмімен', img: 'https://th.bing.com/th/id/OIP.Z_JPy3BGilS9rfEy5KMeUgHaHa?w=196&h=196&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3' }
    ],
    'Комбо': [
      { id: 201, name: 'Комбо Классик', price: '2 500', desc: 'Бургер + Фри + Кола', img: 'https://bahandi.kz/netcat_files/20/31/menu_cheese_burger_chicken_550x550.jpg' }
    ]
  };

  return (
    <div className="container">
      {/* КАТЕГОРИЯЛАРДЫҢ СТИЛІН ӨЗГЕРТУ */}
      <div className="category-tabs" style={{ display: 'flex', gap: '15px', marginBottom: '30px', justifyContent: 'center' }}>
        {Object.keys(menuData).map((cat) => (
          <button 
            key={cat} 
            onClick={() => handleCategoryChange(cat)}
            style={{
              padding: '12px 25px',
              // ЕГЕР ТАҢДАЛСА ЖАСЫЛ, ТАҢДАЛМАСА АШЫҚ СҰР
              backgroundColor: category === cat ? '#00a651' : '#f0f0f0',
              color: category === cat ? 'white' : '#555',
              border: 'none',
              borderRadius: '30px',
              cursor: 'pointer',
              fontWeight: 'bold',
              fontSize: '16px',
              transition: 'all 0.3s ease',
              boxShadow: category === cat ? '0 4px 10px rgba(0, 166, 81, 0.3)' : 'none'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ТАҚЫРЫП ТҮСІН ЖАСЫЛҒА ӨЗГЕРТУ */}
      <h1 className="category-title" style={{ 
        textAlign: 'center', 
        margin: '30px 0', 
        textTransform: 'uppercase',
        color: '#00a651', // ТАҚЫРЫП ТҮСІ ЖАСЫЛ
        letterSpacing: '2px'
      }}>
        {category}
      </h1>

      <div className="product-grid" style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
        gap: '25px',
        padding: '0 10px'
      }}>
        {menuData[category].map((item) => (
          <PostCard 
            key={item.id} 
            item={item} 
            addToCart={addToCart} 
          />
        ))}
      </div>
    </div>
  );
};

export default PostList;