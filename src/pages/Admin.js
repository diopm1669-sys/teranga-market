import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, getDocs, addDoc, deleteDoc, doc } from 'firebase/firestore';
import './Admin.css';

function Admin() {
  const [products, setProducts] = useState([]);
  const [activeTab, setActiveTab] = useState('products');
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    category: '',
    description: ''
  });

  const fetchProducts = async () => {
    const querySnapshot = await getDocs(collection(db, 'products'));
    const productsList = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    setProducts(productsList);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const addProduct = async () => {
    if (!newProduct.name || !newProduct.price || !newProduct.category) {
      alert('Remplissez tous les champs !');
      return;
    }
    await addDoc(collection(db, 'products'), {
      ...newProduct,
      price: parseInt(newProduct.price)
    });
    setNewProduct({ name: '', price: '', category: '', description: '' });
    fetchProducts();
    alert('Produit ajoute !');
  };

  const deleteProduct = async (id) => {
    await deleteDoc(doc(db, 'products', id));
    fetchProducts();
  };

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>Dashboard Admin</h1>
        <p>Bienvenue Mame Mor Diop</p>
      </div>

      <div className="admin-stats">
        <div className="stat-card">
          <h3>{products.length}</h3>
          <p>Produits</p>
        </div>
      </div>

      <div className="admin-tabs">
        <button
          className={activeTab === 'products' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('products')}
        >
          Produits
        </button>
        <button
          className={activeTab === 'add' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('add')}
        >
          Ajouter un produit
        </button>
      </div>

      {activeTab === 'products' && (
        <div className="admin-table">
          <h2>Gestion des Produits</h2>
          <table>
            <thead>
              <tr>
                <th>Nom</th>
                <th>Categorie</th>
                <th>Prix</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id}>
                  <td>{p.name}</td>
                  <td>{p.category}</td>
                  <td>{p.price.toLocaleString()} FCFA</td>
                  <td>
                    <button className="btn-delete" onClick={() => deleteProduct(p.id)}>
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'add' && (
        <div className="admin-form">
          <h2>Ajouter un produit</h2>
          <input
            type="text"
            placeholder="Nom du produit"
            value={newProduct.name}
            onChange={e => setNewProduct({...newProduct, name: e.target.value})}
          />
          <input
            type="number"
            placeholder="Prix en FCFA"
            value={newProduct.price}
            onChange={e => setNewProduct({...newProduct, price: e.target.value})}
          />
          <select
            value={newProduct.category}
            onChange={e => setNewProduct({...newProduct, category: e.target.value})}
          >
            <option value="">Choisir une categorie</option>
            <option value="Mode">Mode</option>
            <option value="Alimentation">Alimentation</option>
            <option value="Beaute">Beaute</option>
            <option value="Technologie">Technologie</option>
            <option value="Maison">Maison</option>
          </select>
          <input
            type="text"
            placeholder="Description"
            value={newProduct.description}
            onChange={e => setNewProduct({...newProduct, description: e.target.value})}
          />
          <button className="btn-add-product" onClick={addProduct}>
            Ajouter le produit
          </button>
        </div>
      )}
    </div>
  );
}

export default Admin;
