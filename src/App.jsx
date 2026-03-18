import React, { useState } from 'react';
import './App.css';

const flowers = [
  { id: 1, name: 'Gül Demeti', price: 150, tag: 'Popüler', img: 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?w=400' },
  { id: 2, name: 'Beyaz Lale', price: 120, tag: 'Yeni', img: 'https://images.unsplash.com/photo-1520763185298-1b434c919102?w=400' },
  { id: 3, name: 'Mavi Orkide', price: 250, tag: 'Özel', img: 'https://images.unsplash.com/photo-1567104990150-51c356397e59?w=400' },
  { id: 4, name: 'Sarı Papatya', price: 90, tag: 'Klasik', img: 'https://images.unsplash.com/photo-1596700057088-77c8621e2e4b?w=400' },
];

function App() {
  const [cart, setCart] = useState(0);

  return (
    <div className="shop-container">
      <nav className="navbar">
        <div className="logo">FLOWER SHOP</div>
        <div className="cart-btn">Sepet ({cart})</div>
      </nav>

      <header className="hero-section">
        <h1>Taze Çiçekler Kapınızda</h1>
        <p>Günün her saati mutluluk gönderin.</p>
      </header>

      <main className="product-list">
        {flowers.map(f => (
          <div key={f.id} className="flower-card">
            <div className="img-holder">
              <img src={f.img} alt={f.name} />
              <span className="badge">{f.tag}</span>
            </div>
            <div className="info">
              <h3>{f.name}</h3>
              <p className="price">{f.price} TMT</p>
              <button onClick={() => setCart(cart + 1)}>Sepete Ekle</button>
            </div>
          </div>
        ))}
      </main>

      <footer className="footer">
        <p>© 2026 Çiçek Satış Portalı - Tüm Hakları Saklıdır.</p>
      </footer>
    </div>
  );
}

export default App;