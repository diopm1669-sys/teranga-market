import React, { useState } from 'react';
import './Home.css';

function Home() {
  const [currentBanner, setCurrentBanner] = useState(0);

  return (
    <div className="home">
      <div className="hero-banner">
        <img src="/hero.png" alt="Teranga Market" className="hero-img" />
        <div className="banner-dots">
          {[0,1,2].map((_, i) => (
            <span
              key={i}
              className={i === currentBanner ? 'dot active' : 'dot'}
              onClick={() => setCurrentBanner(i)}
            />
          ))}
        </div>
      </div>
      <div className="promo-bar">
        <div className="promo-item">Paiement Securise</div>
        <div className="promo-item">Livraison Rapide</div>
        <div className="promo-item">Produits de Qualite</div>
        <div className="promo-item">Service Client 24/7</div>
      </div>
    </div>
  );
}

export default Home;
