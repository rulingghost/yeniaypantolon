import React from 'react';
import { Instagram, Facebook, Twitter, Mail, ArrowRight, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand & Mission */}
          <div className="brand-column">
            <div>
              <span className="footer-brand">YENIAY</span>
              <p className="footer-tagline">PURE ELEGANCE</p>
            </div>
            <p className="footer-mission">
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
            <h4 className="footer-heading">MAĞAZA</h4>
            <ul className="footer-links">
              <li><Link to="/koleksiyon" className="footer-link">Yeni Gelenler</Link></li>
              <li><Link to="/koleksiyon" className="footer-link">Klasik Pantolon</Link></li>
              <li><Link to="/koleksiyon" className="footer-link">Denim Serisi</Link></li>
              <li><Link to="/toptan" className="footer-link">Bayilik & Toptan</Link></li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="footer-heading">DESTEK</h4>
            <ul className="footer-links">
              <li><Link to="/iletisim" className="footer-link">Bize Ulaşın</Link></li>
              <li><Link to="/" className="footer-link">Kargo & Teslimat</Link></li>
              <li><Link to="/" className="footer-link">İade Koşulları</Link></li>
              <li><Link to="/" className="footer-link">KVKK Metni</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="newsletter-column">
             <h4 className="footer-heading">NEWSLETTER</h4>
             <p className="newsletter-text">Özel indirimlerden ve yeni koleksiyonlardan ilk siz haberdar olun.</p>
             <div className="newsletter-form">
                <input 
                    type="email" 
                    placeholder="E-POSTA ADRESİNİZ" 
                    className="newsletter-input"
                />
                <button className="newsletter-btn">
                    <ArrowRight size={20} />
                </button>
             </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          <div>© 2024 YENIAY Giyim. MADE IN TURKEY.</div>
          <div className="bottom-links">
            <span>TERMS & CONDITIONS</span>
            <span>PRIVACY POLICY</span>
          </div>
        </div>
      </div>

      <style>{`
        .footer { background: #050505; color: white; padding-top: 10rem; padding-bottom: 4rem; }
        .footer-grid { display: grid; grid-template-columns: 1.5fr 1fr 1fr 1.5fr; gap: 6rem; margin-bottom: 8rem; }
        .brand-column { display: flex; flex-direction: column; gap: 2.5rem; }
        .footer-brand { font-family: 'Playfair Display'; font-size: 2.5rem; font-weight: 900; letter-spacing: 4px; }
        .footer-tagline { font-size: 0.65rem; letter-spacing: 6px; color: var(--accent); font-weight: 800; margin-top: 2px; }
        .footer-mission { color: #666; font-size: 0.95rem; line-height: 2; max-width: 300px; font-weight: 300; }
        
        .footer-heading { font-size: 0.9rem; margin-bottom: 3rem; color: white; letter-spacing: 3px; text-transform: uppercase; }
        .footer-links { display: flex; flex-direction: column; gap: 1.5rem; color: #666; font-size: 0.85rem; list-style: none; }
        .footer-link { transition: 0.3s; letter-spacing: 1px; }
        .footer-link:hover { color: white; padding-left: 5px; }

        .newsletter-column { display: flex; flex-direction: column; gap: 2.5rem; }
        .newsletter-text { color: #666; font-size: 0.85rem; font-weight: 300; }
        .newsletter-form { position: relative; }
        .newsletter-input { 
            width: 100%; 
            background: none; 
            border: none; 
            border-bottom: 1px solid #333; 
            padding: 1.5rem 0;
            color: white;
            font-size: 0.75rem;
            letter-spacing: 2px;
            outline: none;
        }
        .newsletter-btn { position: absolute; right: 0; bottom: 1.5rem; color: var(--accent); }

        .footer-bottom { 
            border-top: 1px solid #111; 
            padding-top: 3rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 0.7rem;
            color: #333;
            letter-spacing: 2px;
        }
        .bottom-links { display: flex; gap: 3rem; }

        @media (max-width: 768px) {
            .footer { padding-top: 6rem; }
            .footer-grid { grid-template-columns: 1fr; gap: 3rem; margin-bottom: 4rem; text-align: center; }
            .brand-column, .footer-links, .newsletter-column { align-items: center; }
            .footer-heading { margin-bottom: 1.5rem; }
            .footer-mission { text-align: center; }
            
            .footer-bottom { flex-direction: column; gap: 1.5rem; text-align: center; }
            .bottom-links { flex-direction: column; gap: 1rem; }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
