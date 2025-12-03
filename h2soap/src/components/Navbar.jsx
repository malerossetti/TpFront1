

import React from 'react';
import { Link } from 'react-router-dom'; 

function Navbar() {
  return (
    <header>
      <img src="/assets/logoh2soap.svg" width="100px" height="100px" alt="Logo H2Soap" />
      <nav>
        <ul className="navbar">
          <li><Link to="/">Home</Link></li> 
          <li><Link to="/productos">Productos</Link></li>
          <li><Link to="/conocenos">Conocenos</Link></li>
          <li><Link to="/contacto">Escribinos</Link></li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;