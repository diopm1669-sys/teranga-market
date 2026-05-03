import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

function Navbar({ cartCount }) {
  const [search, setSearch] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [menuOpen]);

  const handleSearch = () => {
    if (search.trim()) {
      navigate('/shop?search=' + search);
    }
  };

  const categories = [
    { name: 'Boutiques Officielles', cat: 'Boutiques' },
    { name: 'Telephones et Tablettes', cat: 'Technologie' },
    { name: 'TV et High Tech', cat: 'Technologie' },
    { name: 'Electromenager', cat: 'Maison' },
    { name: 'Sante et Beaute', cat: 'Beaute' },
    { name: 'Supermarche', cat: 'Alimentation' },
    { name: 'Mode', cat: 'Mode' },
    { name: 'Maison et Bureau', cat: 'Maison' },
    { name: 'Informatique', cat: 'Technologie' },
    { name: 'Articles de Sport', cat: 'Sport' },
    { name: 'Produits pour Bebes', cat: 'Bebe' },
    { name: 'Autres categories', cat: '' },
  ];

  const goToCategory = (cat) => {
    setMenuOpen(false);
    if (cat) navigate('/shop?category=' + cat);
    else navigate('/shop');
  };

  return (
    <>
      <header className="header">
        <div className="header-top">
          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            &#9776;
          </button>
          <div className="header-logo">
            <Link to="/">Teranga Market</Link>
          </div>
          <div className="header-search">
            <input
              type="text"
              placeholder="Rechercher un produit..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              onKeyPress={e => e.key === 'Enter' && handleSearch()}
            />
            <button onClick={handleSearch}>Rechercher</button>
          </div>
          <div className="header-actions">
            <Link to="/login" className="btn-connect">Connexion</Link>
            <Link to="/cart" className="btn-cart">
              Panier {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>
          </div>
        </div>
        <div className="header-bottom">
          <Link to="/shop?category=Mode">Mode</Link>
          <Link to="/shop?category=Alimentation">Supermarche</Link>
          <Link to="/shop?category=Beaute">Sante et Beaute</Link>
          <Link to="/shop?category=Technologie">Telephones</Link>
          <Link to="/shop?category=Maison">Maison et Bureau</Link>
          <Link to="/shop?category=Sport">Articles de Sport</Link>
          <Link to="/shop">Tout voir</Link>
        </div>
      </header>

      {menuOpen && (
        <div className="side-menu-overlay" onClick={() => setMenuOpen(false)}>
          <div className="side-menu" onClick={e => e.stopPropagation()}>
            <div className="side-menu-header">
              <h3>Toutes les categories</h3>
              <button onClick={() => setMenuOpen(false)}>X</button>
            </div>
            <ul>
              {categories.map((item, index) => (
                <li key={index} onClick={() => goToCategory(item.cat)}>
                  {item.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
