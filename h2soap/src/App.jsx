

import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Importa los componentes estructurales
import Navbar from './components/Navbar'; 
import Footer from './components/Footer';

// Importa los componentes de Contenido
import Home from './components/Home';
import Productos from './components/Productos';
import Gallery from './components/Gallery'; 
import Contact from './components/Contact';


const homeBanner = {
    url: "https://acdn-us.mitiendanube.com/stores/001/686/585/themes/new_linkedman/2-slide-1758120525990-4917153691-903cbf631432c726da5af5bffa0d72451758120527-1920-1920.webp?361850081",
    title: "Banner Principal H2Soap",
};

function App() {
  return (
    <>
      <Navbar /> 
      <main style={{ marginTop: '100px', minHeight: '60vh' }}> 
        <Routes>
          {/* RUTA HOME: Pasa props al componente Home  */}
          <Route 
            path="/" 
            element={<Home bannerUrl={homeBanner.url} bannerTitle={homeBanner.title} />} 
          />
          {/* Otras Rutas */}
          <Route path="/productos" element={<Productos />} />
          <Route path="/conocenos" element={<Gallery />} />
          <Route path="/contacto" element={<Contact />} />
          
          {/* Ruta de fallback si no encuentra ninguna de las anteriores */}
          <Route path="*" element={<h2>Error 404: Página No Encontrada</h2>} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;