
import { useState } from 'react';
function Contact() {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    firstPurchase: false,
  });


  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;

    setFormData({ 
      ...formData, 
      [name]: newValue 
    });
  };


  const handleSubmit = (e) => {
    e.preventDefault();
    

    console.log('Datos del Formulario Enviados:', formData); 
    
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: '',
      firstPurchase: false,
    });
    console.log('Formulario reseteado.');
  };
  
  return (
    <section id="formulario">
      <div className="contact-wrapper">
        <h2>Contactanos!</h2>
        <form onSubmit={handleSubmit} className="contact-form">
            
          <div className="form-group">
              <label htmlFor="name">Nombre:</label>
              <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  placeholder="Tu nombre" 
                  required
                  value={formData.name} 
                  onChange={handleChange} 
                  className="form-input" 
              />
          </div>

          <div className="form-group">
              <label htmlFor="email">Correo Electrónico (Mail):</label>
              <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  placeholder="ejemplo@correo.com" 
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
              />
          </div>

          <div className="form-group">
              <label htmlFor="phone">Teléfono:</label>
              <input 
                  type="tel" 
                  id="phone" 
                  name="phone" 
                  placeholder="(Cod. Área) 1234 5678"
                  value={formData.phone}
                  onChange={handleChange}
                  className="form-input"
              />
          </div>

          <div className="form-group">
              <label htmlFor="message">Mensaje:</label>
              <textarea 
                  id="message" 
                  name="message" 
                  rows="5" 
                  placeholder="Escribe tu mensaje aquí..." 
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="form-input"
              ></textarea>
          </div>

          <div className="form-group checkbox-group">
              <input 
                  type="checkbox" 
                  id="first-purchase" 
                  name="firstPurchase" 
                  checked={formData.firstPurchase}
                  onChange={handleChange}
              />
              <label htmlFor="first-purchase">¿Primera compra?</label>
          </div>

          <div className="button-group">
              <button type="submit" className="submit-btn">Enviar</button>
              <button type="button" onClick={handleReset} className="reset-btn">Limpiar Formulario</button> 
          </div>
        </form>
      </div>
    </section>
  );
}

export default Contact;