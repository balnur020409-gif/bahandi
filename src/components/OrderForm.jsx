import React, { useState } from 'react';

const OrderForm = ({ totalPrice, onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Төлем жасау имитациясы (2 секунд күтеді)
    setTimeout(() => {
      setLoading(false);
      alert("Тапсырыс сәтті қабылданды! Төлеміңіз өтті.");
      onSuccess();
    }, 2000);
  };

  return (
    <div className="modal-overlay">
      <div className="order-modal">
        <div className="modal-header">
          <h2>Тапсырысты рәсімдеу</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        
        <form className="order-form" onSubmit={handleSubmit}>
          <div className="payment-sum">
            <span>Төленетін сома:</span>
            <strong>{totalPrice.toLocaleString()} ₸</strong>
          </div>

          <div className="input-group">
            <label>Толық атыңыз</label>
            <input type="text" placeholder="Мысалы: Азамат Алиев" required />
          </div>

          <div className="input-group">
            <label>Телефон нөміріңіз</label>
            <input type="number" placeholder="+7 (___) ___-__-__" required />
          </div>

          <div className="input-group">
            <label>Жеткізу мекен-жайы</label>
            <textarea placeholder="Көшесі, үй нөмірі, пәтер" required></textarea>
          </div>

          <div className="payment-methods">
            <p>Төлем түрі:</p>
            <div className="radio-group">
              <label><input type="radio" name="pay" defaultChecked /> Kaspi QR</label>
              <label><input type="radio" name="pay" /> Картамен</label>
            </div>
          </div>

          <button type="submit" className="confirm-btn" disabled={loading}>
            {loading ? "Төлем жүріп жатыр..." : "Төлемді растау"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default OrderForm;