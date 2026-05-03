import React from 'react';
import './Cart.css';

function Cart({ cart, removeFromCart }) {
  const total = cart.reduce((sum, item) => {
    const price = parseInt(item.price.replace(/[^0-9]/g, ''));
    return sum + price;
  }, 0);

  return (
    <div className="cart-page">
      <h1>Mon Panier</h1>
      {cart.length === 0 ? (
        <div className="cart-empty">
          <p>Votre panier est vide !</p>
        </div>
      ) : (
        <div className="cart-content">
          {cart.map((item, index) => (
            <div className="cart-item" key={index}>
              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <p>{item.price}</p>
              </div>
              <button className="btn-remove" onClick={() => removeFromCart(index)}>
                Supprimer
              </button>
            </div>
          ))}
          <div className="cart-total">
            <h2>Total : {total.toLocaleString()} FCFA</h2>
            <button className="btn-order">Commander</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
