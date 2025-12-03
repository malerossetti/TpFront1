
import React from 'react';

const galleryItems = [
  { id: 1, title: 'Paulita', description: 'Directora creativa y de comunicacion H2Soap', image: '/assets/paulita.png' },
  { id: 2, title: 'Balto', description: 'Mascota H2Soap', image: '/assets/balto.png' },
  { id: 3, title: 'Línea de productos', description: 'Tenemos muchisimos productos con distintas propiedades!', image: '/assets/propiedades.png' },
  { id: 4, title: 'Local', description: 'Nuestro local se encuentra en Beruti 3424 - Palermo', image: '/assets/local.png' },
  { id: 5, title: 'Eventos', description: 'Encontranos en eventos como la Bioferia', image: '/assets/bioferia.png' },
  { id: 6, title: 'Cobertura', description: 'Tenemos recoleccion de envases! Consulta por tu domicilio', image: '/assets/envases.png' },
  { id: 7, title: 'Miranos!', description: 'Encontranos los domingos a las 9AM en TN, sector ambiental', image: '/assets/television.png' },
];

function Gallery() {
  return (
    <section id="galeria">
      <h3 id="hache3productos">Conocenos!</h3>
      <p>Conoce quienes estan detras de los mejores productos de limpieza</p>
      
      <div className="gallery-grid">
        {galleryItems.map(item => (
          <div key={item.id} className="gallery-card">
            <img src={item.image} alt={item.title} loading="lazy" />
            <h5>{item.title}</h5>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;