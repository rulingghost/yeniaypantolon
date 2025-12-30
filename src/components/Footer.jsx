import React from 'react';
import { Instagram, Facebook, Twitter, Mail, ArrowRight, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{ background: '#050505', color: 'white', paddingTop: '10rem', paddingBottom: '4rem' }}>
      <div className="container">
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1.5fr 1fr 1fr 1.5fr', 
          gap: '6rem',
          marginBottom: '8rem'
        }}>
          {/* Brand & Mission */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            <div>
              <span style={{ fontFamily: 'Playfair Display', fontSize: '2.5rem', fontWeight: 900, letterSpacing: '4px' }}>YENIAY</span>
              <p style={{ fontSize: '0.65rem', letterSpacing: '6px', color: 'var(--accent)', fontWeight: 800, marginTop: '2px' }}>PURE ELEGANCE</p>
            </div>
            <p style={{ color: '#666', fontSize: '0.95rem', lineHeight: '2', maxWidth: '300px', fontWeight: 300 }}>
              1995'ten beri erkek modasının zirvesinde, zanaatkarlık ve modern tasarımı birleştiriyoruz. Her dikişte kalite, her tasarımda özgünlük.
            </p>
            <div style={{ display: 'flex', gap: '2rem' }}>
              <Instagram size={18} style={{ cursor: 'pointer', opacity: 0.5, transition: '0.3s' }} onMouseEnter={e => e.target.style.opacity = 1} />
              <Facebook size={18} style={{ cursor: 'pointer', opacity: 0.5, transition: '0.3s' }} />
              <Twitter size={18} style={{ cursor: 'pointer', opacity: 0.5, transition: '0.3s' }} />
            </div>
          </div>

          {/* Service */}
          <div>
            <h4 style={{ fontSize: '0.9rem', marginBottom: '3rem', color: 'white', letterSpacing: '3px', textTransform: 'uppercase' }}>MAĞAZA</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', color: '#666', fontSize: '0.85rem' }}>
              <li><Link to="/koleksiyon" className="footer-link">Yeni Gelenler</Link></li>
              <li><Link to="/koleksiyon" className="footer-link">Klasik Pantolon</Link></li>
              <li><Link to="/koleksiyon" className="footer-link">Denim Serisi</Link></li>
              <li><Link to="/toptan" className="footer-link">Bayilik & Toptan</Link></li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 style={{ fontSize: '0.9rem', marginBottom: '3rem', color: 'white', letterSpacing: '3px', textTransform: 'uppercase' }}>DESTEK</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', color: '#666', fontSize: '0.85rem' }}>
              <li><Link to="/iletisim" className="footer-link">Bize Ulaşın</Link></li>
              <li><Link to="/" className="footer-link">Kargo & Teslimat</Link></li>
              <li><Link to="/" className="footer-link">İade Koşulları</Link></li>
              <li><Link to="/" className="footer-link">KVKK Metni</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
             <h4 style={{ fontSize: '0.9rem', color: 'white', letterSpacing: '3px', textTransform: 'uppercase' }}>NEWSLETTER</h4>
             <p style={{ color: '#666', fontSize: '0.85rem', fontWeight: 300 }}>Özel indirimlerden ve yeni koleksiyonlardan ilk siz haberdar olun.</p>
             <div style={{ position: 'relative' }}>
                <input 
                    type="email" 
                    placeholder="E-POSTA ADRESİNİZ" 
                    style={{ 
                        width: '100%', 
                        background: 'none', 
                        border: 'none', 
                        borderBottom: '1px solid #333', 
                        padding: '1.5rem 0',
                        color: 'white',
                        fontSize: '0.75rem',
                        letterSpacing: '2px',
                        outline: 'none'
                    }} 
                />
                <button style={{ 
                    position: 'absolute', right: 0, bottom: '1.5rem', color: 'var(--accent)'
                }}>
                    <ArrowRight size={20} />
                </button>
             </div>
          </div>
        </div>

        {/* Bottom */}
        <div style={{ 
          borderTop: '1px solid #111', 
          paddingTop: '3rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '0.7rem',
          color: '#333',
          letterSpacing: '2px'
        }}>
          <div>© 2024 YENIAY Giyim. MADE IN TURKEY.</div>
          <div style={{ display: 'flex', gap: '3rem' }}>
            <span>TERMS & CONDITIONS</span>
            <span>PRIVACY POLICY</span>
          </div>
        </div>
      </div>

      <style>{`
        .footer-link { transition: 0.3s; letter-spacing: 1px; }
        .footer-link:hover { color: white; padding-left: 5px; }
      `}</style>
    </footer>
  );
};

export default Footer;
