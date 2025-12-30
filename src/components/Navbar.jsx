import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, User, Menu, X, Phone, Heart } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { motion, AnimatePresence } from 'framer-motion';
import CartDrawer from './CartDrawer';
import SearchModal from './SearchModal';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  
  const { cart } = useProducts();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const categories = [
    { name: 'KOLEKSİYON', path: '/koleksiyon' },
    { name: 'TOPTAN', path: '/toptan' },
    { name: 'HAKKIMIZDA', path: '/hakkimizda' },
    { name: 'İLETİŞİM', path: '/iletisim' }
  ];

  return (
    <>
      <nav className={`glass-nav ${isScrolled ? 'nav-scrolled' : ''}`}>
        {/* Top Header - Super Minimal */}
        {!isScrolled && (
          <div className="top-bar">
            1500 TL ÜZERİ SİPARİŞLERDE ÜCRETSİZ KARGO VE DEĞİŞİM AVANTAJI
          </div>
        )}

        <div className="container nav-container">
          {/* Menu Button - Only show icon on desktop too if needed, but keeping it standard for now */}
          <div className="desktop-menu" style={{ flex: 1 }}>
            <ul style={{ display: 'flex', gap: '2.5rem', listStyle: 'none' }}>
              {categories.slice(0, 2).map((cat) => (
                <li key={cat.name}>
                  <Link to={cat.path} className="nav-link">{cat.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Logo Center */}
          <Link to="/" className={`brand-logo ${isScrolled ? 'scrolled' : ''}`}>
            <span className="brand-name">YENIAY</span>
             <span className="brand-tagline">PURE ELEGANCE</span>
          </Link>

          {/* Actions Right */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1, justifyContent: 'flex-end', zIndex: 1001 }}>
            <div className="desktop-menu" style={{ marginRight: '2rem' }}>
              <ul style={{ display: 'flex', gap: '2.5rem', listStyle: 'none' }}>
                {categories.slice(2).map((cat) => (
                  <li key={cat.name}>
                    <Link to={cat.path} className="nav-link">{cat.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
            
            <button onClick={() => setSearchOpen(true)} className="nav-icon-btn"><Search size={22} /></button>
            <Link to="/admin" className="nav-icon-btn d-none-mobile"><User size={22} /></Link>
            <button onClick={() => setCartOpen(true)} className="nav-icon-btn" style={{ position: 'relative' }}>
              <ShoppingBag size={22} />
              {cart.length > 0 && (
                <span className="cart-badge">{cart.reduce((a,c) => a+c.quantity, 0)}</span>
              )}
            </button>
            <button 
              className="mobile-toggle" 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{ padding: '0.5rem', marginLeft: '0.5rem' }}
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mobile-menu-overlay"
            >
              <ul className="mobile-menu-list">
                {categories.map((cat) => (
                  <li key={cat.name}>
                    <Link 
                      to={cat.path} 
                      onClick={() => setMobileMenuOpen(false)}
                      className="mobile-menu-link"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
              
              <div className="mobile-menu-footer">
                  <p>Bizi Takip Edin</p>
                  <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '1rem', opacity: 0.5 }}>
                      <Link to="#">Instagram</Link>
                      <Link to="#">Twitter</Link>
                  </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Slide-out Components */}
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      <style>{`
        .top-bar {
            background: var(--primary); 
            color: white; 
            font-size: 0.65rem; 
            padding: 0.7rem 0;
            letter-spacing: 2px;
            text-align: center;
            font-weight: 700;
        }

        .nav-container {
            display: flex;
            justify-content: space-between;
            align-items: center;
            height: ${isScrolled ? '70px' : '100px'};
            transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .brand-logo {
            display: flex;
            flex-direction: column;
            align-items: center;
            flex: 1;
            z-index: 1001;
            color: var(--primary);
            transition: all 0.5s ease;
        }
        
        .brand-name {
            font-family: 'Playfair Display'; 
            font-size: ${isScrolled ? '1.8rem' : '2.8rem'}; 
            font-weight: 900; 
            letter-spacing: 5px;
            transition: all 0.5s ease;
        }

        .brand-tagline {
            font-size: 0.55rem; 
            letter-spacing: 6px; 
            text-transform: uppercase;
            color: var(--accent);
            margin-top: -5px;
            font-weight: 800;
            transition: all 0.5s ease;
            opacity: ${isScrolled ? 0 : 1};
        }

        .mobile-menu-overlay {
            position: fixed;
            inset: 0;
            background: white;
            z-index: 1000;
            padding: 8rem 2rem 2rem;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
        }
        
        .mobile-menu-list {
            display: flex;
            flex-direction: column;
            gap: 2.5rem;
            text-align: center;
            list-style: none;
        }

        .mobile-menu-link {
            font-size: 2.5rem;
            font-weight: 900;
            color: var(--primary);
            font-family: 'Playfair Display';
        }
        
        .mobile-menu-footer {
            margin-top: auto;
            text-align: center;
            font-size: 0.8rem;
            letter-spacing: 2px;
        }

        .nav-icon-btn { 
            color: var(--primary); 
            padding: 0.8rem; 
            border-radius: 50%;
            display: flex;
            align-items: center;
        }
        .nav-icon-btn:hover { background: #f5f5f5; }
        
        .nav-link {
          font-weight: 700;
          font-size: 0.75rem;
          color: var(--primary);
          letter-spacing: 2px;
          position: relative;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 1.5px;
          background: var(--accent);
          transition: 0.4s;
        }
        .nav-link:hover::after { width: 100%; }

        .desktop-menu { display: none; }
        @media (min-width: 1024px) {
          .desktop-menu { display: block; }
          .mobile-toggle { display: none !important; }
        }
        
        .nav-scrolled {
           background: rgba(255,255,255,0.95);
           box-shadow: 0 10px 30px rgba(0,0,0,0.03);
        }

        .cart-badge {
          position: absolute;
          top: 6px;
          right: 6px;
          background: var(--accent);
          color: white;
          font-size: 0.6rem;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
        }
        
        @media (max-width: 768px) {
            .d-none-mobile { display: none !important; }
            
            .brand-name {
                font-size: 1.8rem;
            }
            .brand-tagline {
                display: none;
            }
            .mobile-menu-link {
                font-size: 2rem;
            }
            .nav-container {
                height: 70px !important;
            }
            .top-bar {
                display: none;
            }
        }
      `}</style>
    </>
  );
};

export default Navbar;
