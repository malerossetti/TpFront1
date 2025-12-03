

import React from 'react';

function Card({ titulo, precio, imageUrl }) {
  return (
    <div className="product-card">
      <img src={imageUrl} alt={titulo} width="150px" /> 
      <h3>{titulo}</h3>
      <p className="price">{precio}</p>
      <button className="add-to-cart">Comprar</button>
    </div>
  );
}

export default Card;