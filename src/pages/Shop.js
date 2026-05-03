import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, getDocs } from 'firebase/firestore';
import { useLocation } from 'react-router-dom';
import './Shop.css';

function Shop({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('Tous');
  const location = useLocation();

  const categories = [
    'Tous',
    'Technologie',
    'Mode',
    'Alimentation',
    'Beaute',
    'Maison',
    'Sport',
    'Bebe',
    'Boutiques',
  ];

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const category = params.get('category');
    if (category) setActiveCategory(category);
    else setActiveCategory('Tous');
  }, [location]);

  useEffect(() => {
    const fetchProducts = async () => {
      const querySnapshot = await getDocs(collection(db, 'products'));
      const productsList = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setProducts(productsList);
      setLoading(false);
    };
    fetchProducts();
  }, []);

  const filteredProducts = activeCategory === 'Tous'
    ? products
    : products.filter(p => p.category === activeCategory);

  if (loading) {
    return (
      <div className="loading">
        <h2>Chargement des produits...</h2>
      </div>
    );
  }

  return (
    <div className="shop">
      <h1>Notre Boutique</h1>
      <div className="filter-bar">
        {categories.map(cat => (
          <button
            key={cat}
            className={activeCategory === cat ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      {filteredProducts.length === 0 ? (
        <div className="empty">
          <h2>Aucun produit dans cette categorie</h2>
        </div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map(p => (
            <div className="product-card" key={p.id}>
              <h3>{p.name}</h3>
              <p className="product-category">{p.category}</p>
              <p className="product-description">{p.description}</p>
              <p className="product-price">{p.price.toLocaleString()} FCFA</p>
              <button className="btn-buy" onClick={() => addToCart(p)}>
                Ajouter au panier
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Shop;
