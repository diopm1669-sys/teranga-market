import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h2>Teranga Market</h2>
          <p>Le marche digital 100% senegalais</p>
        </div>
        <div className="footer-links">
          <h3>Navigation</h3>
          <ul>
            <li>Accueil</li>
            <li>Boutique</li>
            <li>Connexion</li>
          </ul>
        </div>
        <div className="footer-contact">
          <h3>Contact</h3>
          <p>Email : diopm1669@gmail.com</p>
          <p>WhatsApp : +221 XX XXX XX XX</p>
          <p>Dakar, Senegal</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>2026 Teranga Market - Fait avec amour au Senegal</p>
      </div>
    </footer>
  );
}

export default Footer;
