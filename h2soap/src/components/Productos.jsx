
import React from 'react';
import Card from './Card';

const productData = [
  { id: 1, title: 'Alcohol Sanitizante 70%', price: '$500.00', image: '/assets/1.jpg' },
  { id: 2, title: 'Jabon liquido para la ropa', price: '$750.00', image: '/assets/2.jpg' },
  { id: 3, title: 'Detergente vajilla', price: '$1200.00', image: '/assets/3.jpg' },
  { id: 4, title: 'Limpia vidrios', price: '$1200.00', image: '/assets/4.jpg' },
  { id: 5, title: 'Limpiador multisuperficie', price: '$1200.00', image: '/assets/5.jpg' },
];

function Productos() {
  return (
    <section id="productos">
          <h3 id="hache3productos"> No te pierdas nuestros productos:</h3>

      
      <div className="card-container">
        {productData.map(product => (
          <Card 
            key={product.id} 
            titulo={product.title}
            precio={product.price}
            imageUrl={product.image}
          />
        ))}
      </div>
    </section>
  );
}

export default Productos;