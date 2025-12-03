
import { useState } from 'react'; 


const SubscriptionForm = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); 
    console.log('Suscripción solicitada con:', email);
    setEmail('');
    alert('¡Gracias por suscribirte!');
  };
  
  return (
    <div className="cta-container">
      <h3>Suscribite para más promos!</h3>
      <form className="email-form" onSubmit={handleSubmit}>
        <input 
          type="email" 
          placeholder="Ingresa tu email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit">Suscribirse</button>
      </form>
    </div>
  );
};


function Home({ bannerUrl, bannerTitle }) { 
  return (
    <section id="home">
      <div className="image-container">
        {}
        <img 
          src={bannerUrl} 
          alt={bannerTitle} 
          width="80%" 
          height="33.3%"
        />
        <SubscriptionForm />
      </div>
    </section>
  );
}

export default Home;