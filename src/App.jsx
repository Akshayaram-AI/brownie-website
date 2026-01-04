import React, { useEffect, useState } from 'react';
import CustomCursor from './components/CustomCursor';
import SmoothScroll from './components/SmoothScroll';
import Loader from './components/Loader';
import Header from './components/Header';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Reviews from './components/Reviews';
import About from './components/About';
import Footer from './components/Footer';
import ProductModal from './components/ProductModal';
import Cart from './components/Cart';
import Admin from './pages/Admin';
import { CartProvider } from './context/CartContext';

function App() {
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    // Simple routing based on hash
    const handleRouteChange = () => {
      const hash = window.location.hash;
      if (hash === '#/admin') {
        setCurrentPage('admin');
      } else {
        setCurrentPage('home');
      }
    };

    handleRouteChange();
    window.addEventListener('hashchange', handleRouteChange);

    return () => window.removeEventListener('hashchange', handleRouteChange);
  }, []);

  // Admin page doesn't need custom cursor or smooth scroll
  if (currentPage === 'admin') {
    return (
      <div className="App">
        <Admin />
      </div>
    );
  }

  return (
    <CartProvider>
      <div className="App overflow-x-hidden max-w-[100vw]">
        <CustomCursor />
        {loading && <Loader onComplete={() => setLoading(false)} />}
        {!loading && (
          <>
            <Header />
            <Cart />
            <SmoothScroll>
              <Hero />
              <Menu />
              <Reviews />
              <About />
              <Footer />
            </SmoothScroll>
            <ProductModal />
          </>
        )}
      </div>
    </CartProvider>
  );
}

export default App;
