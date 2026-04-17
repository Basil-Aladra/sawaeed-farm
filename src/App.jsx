import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import Activities from './components/Activities';
import Services from './components/Services';
import Gallery from './components/Gallery';
import JoinUs from './components/JoinUs';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';
import Cursor from './components/Cursor';

function App() {
  return (
    <div className="font-tajawal text-color-earth-brown bg-color-cream selection:bg-color-gold-accent selection:text-white">
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <AboutUs />
        <Activities />
        <Services />
        <Gallery />
        <JoinUs />
        <ContactUs />
      </main>
      <Footer />
    </div>
  );
}

export default App;

