import React, { useMemo, useEffect } from 'react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Truck, ShieldCheck, RefreshCcw, CreditCard, ArrowRight, Scissors, Ruler, Droplets } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { Link } from 'react-router-dom';
import CountdownBanner from '../components/CountdownBanner';
import craftsmanshipImg from '../assets/images/craftsmanship.png';

const Home = () => {
  const { products } = useProducts();
  const featuredProducts = useMemo(() => products.slice(0, 4), [products]);
  const newArrivals = useMemo(() => [...products].reverse().slice(0, 4), [products]);

  // Reveal animations on scroll logic is handled by CSS reveal class or Framer
  
  return (
    <main style={{ background: 'white' }}>
      <Hero />
      <CountdownBanner />

      {/* Philosophy Section */}
      <section className="philosophy-section">
        <div className="container">
          <div className="philosophy-grid">
             <div>
                <motion.span 
                   initial={{ opacity: 0 }}
                   whileInView={{ opacity: 1 }}
                   viewport={{ once: true }}
                   className="section-subtitle"
                >
                    FELSEFEMİZ
                </motion.span>
                <h2 className="philosophy-title">Zamanın <br /> Ötesinde <br /> Bir Duruş.</h2>
             </div>
             <div>
                <p className="philosophy-text">
                    Yeniay olarak sadece pantolon üretmiyoruz; her bir dikişte konforu ve stili harmanlıyoruz. Seçilmiş kumaşlar ve usta ellerin dokunuşuyla her parça bir sanat eserine dönüşüyor.
                </p>
                <div className="stats-grid">
                    <div>
                        <h4 className="stat-number">150+</h4>
                        <p className="stat-label">BAYİ AĞI</p>
                    </div>
                    <div>
                        <h4 className="stat-number">29 YIL</h4>
                        <p className="stat-label">TECRÜBE</p>
                    </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Featured Grid */}
      <section className="featured-section">
        <div className="container">
          <header style={{ textAlign: 'center', marginBottom: '8rem' }} className="section-header">
             <h2 className="section-title">Haftanın Seçkisi</h2>
             <p className="section-desc">Tasarımlarımızdaki ince detayları ve her bedende mükemmel duruşu keşfedin.</p>
          </header>

          <div className="product-grid">
            {featuredProducts.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <ProductCard product={p} />
              </motion.div>
            ))}
          </div>
          
          <div style={{ textAlign: 'center', marginTop: '6rem' }}>
            <Link to="/koleksiyon" className="btn-outline">TÜM KOLEKSİYONU İNCELE</Link>
          </div>
        </div>
      </section>

      {/* Craftsmanship Section */}
      <section className="craftsmanship-section">
         <img 
            src={craftsmanshipImg} 
            className="craftsmanship-img"
         />
         <div className="craftsmanship-overlay">
            <div className="container craftsmanship-container">
                <div style={{ color: 'white' }}>
                    <h2 className="craftsmanship-title">Detaylardaki <br /><span style={{ color: 'var(--accent)' }}>Mükemmellik.</span></h2>
                    <div className="features-list">
                        {[
                            { icon: <Scissors size={32} />, title: 'Özel Kesim', desc: 'Vücut tipinize uyum sağlayan ergonomik kalıplar.' },
                            { icon: <Droplets size={32} />, title: 'Premium Kumaş', desc: 'Leke tutmayan ve nefes alan özel dokuma lifler.' }
                        ].map((f, i) => (
                            <div key={i}>
                                <div style={{ color: 'var(--accent)', marginBottom: '1.5rem' }}>{f.icon}</div>
                                <h4 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>{f.title}</h4>
                                <p style={{ opacity: 0.6, fontSize: '0.9rem' }}>{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
         </div>
      </section>

      {/* Latest Arrivals - Big Slide Experience */}
      <section className="arrivals-section">
        <div className="container">
           <div className="arrivals-header">
              <div>
                <h2 className="section-title-sm">Yeni Gelenler</h2>
                <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>Sezonun en taze parçalarıyla tanışın.</p>
              </div>
              <Link to="/koleksiyon" className="collection-link">KOLEKSİYONA GİT</Link>
           </div>
          
          <div className="product-grid">
            {newArrivals.map((p, i) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid - Modern Layout */}
      <section className="benefits-section">
        <div className="container">
          <div className="benefits-grid">
            {[
              { icon: <Truck size={36} />, title: 'Aynı Gün Kargo', desc: 'Saat 15:00\'e kadar verilen siparişler aynı gün kapınızda.' },
              { icon: <ShieldCheck size={36} />, title: 'IYZICO Güvenliği', desc: 'Banka kartınızla 256-bit SSL korumalı güvenli alışveriş.' },
              { icon: <RefreshCcw size={36} />, title: 'Ücretsiz Değişim', desc: 'Beden uymadı mı? 14 gün içinde kapınızdan ücretsiz alalım.' },
              { icon: <CreditCard size={36} />, title: '12 Taksit', desc: 'Tüm kredi kartlarına vade farksız taksit seçenekleri.' },
            ].map((f, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{ color: 'var(--accent)', marginBottom: '2rem', display: 'flex', justifyContent: 'center' }}>{f.icon}</div>
                <h4 style={{ marginBottom: '1rem', fontSize: '1.2rem', fontFamily: 'Outfit' }}>{f.title}</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Preview or Brand Wall */}
      <section style={{ padding: '6rem 4rem', background: '#000', textAlign: 'center' }}>
         <h3 style={{ color: 'white', fontSize: '1.2rem', letterSpacing: '8px', opacity: 0.5, textTransform: 'uppercase' }}>#yeniaystyle</h3>
      </section>

      <style>{`
        .philosophy-section { padding: 12rem 0; background: #000; color: white; }
        .philosophy-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 8rem; align-items: center; }
        .philosophy-title { font-size: 4rem; margin-top: 2rem; line-height: 1; }
        .section-subtitle { color: var(--accent); font-weight: 800; letter-spacing: 5px; font-size: 0.8rem; }
        .philosophy-text { font-size: 1.4rem; line-height: 1.8; font-weight: 300; opacity: 0.8; }
        .stats-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; margin-top: 4rem; }
        .stat-number { color: var(--accent); font-size: 2.5rem; margin-bottom: 0.5rem; }
        .stat-label { font-size: 0.8rem; opacity: 0.5; letter-spacing: 2px; }

        .featured-section { padding: 10rem 0; }
        .section-desc { color: var(--text-muted); font-size: 1.2rem; max-width: 600px; margin: 0 auto; }
        .product-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); gap: 4rem 2rem; }

        .craftsmanship-section { height: 90vh; position: relative; overflow: hidden; }
        .craftsmanship-img { width: 100%; height: 100%; object-fit: cover; }
        .craftsmanship-overlay { position: absolute; inset: 0; background: rgba(5,5,5,0.7); display: flex; align-items: center; }
        .craftsmanship-container { display: grid; grid-template-columns: 1fr 1fr; gap: 5rem; }
        .craftsmanship-title { font-size: 5rem; line-height: 1; margin-bottom: 3rem; }
        .features-list { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; }

        .arrivals-section { padding: 10rem 0; background: #fafafa; }
        .arrivals-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 6rem; }
        .section-title-sm { font-size: 3.5rem; }
        .collection-link { font-weight: 800; letter-spacing: 2px; border-bottom: 2px solid var(--accent); padding-bottom: 0.5rem; }

        .benefits-section { padding: 8rem 0; background: white; border-top: 1px solid #f0f0f0; }
        .benefits-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 4rem; }

        @media (max-width: 768px) {
            .philosophy-section { padding: 6rem 0; }
            .philosophy-grid { grid-template-columns: 1fr; gap: 4rem; }
            .philosophy-title { font-size: 2.5rem; }
            .philosophy-text { font-size: 1.1rem; }
            .stats-grid { gap: 2rem; }
            
            .featured-section, .arrivals-section { padding: 6rem 0; }
            .section-header { margin-bottom: 4rem !important; }
            .product-grid { grid-template-columns: 1fr; gap: 3rem; }
            
            .craftsmanship-section { height: auto; padding: 6rem 0; background: #111; }
            .craftsmanship-img { display: none; }
            .craftsmanship-overlay { position: relative; background: transparent; padding: 0; }
            .craftsmanship-container { grid-template-columns: 1fr; gap: 3rem; }
            .craftsmanship-title { font-size: 3rem; margin-bottom: 2rem; }
            .features-list { grid-template-columns: 1fr; gap: 2.5rem; }

            .arrivals-header { flex-direction: column; align-items: flex-start; gap: 2rem; margin-bottom: 4rem; }
            .section-title-sm { font-size: 2.5rem; }
            
            .benefits-section { padding: 6rem 0; }
            .benefits-grid { grid-template-columns: 1fr; gap: 3rem; }
        }
      `}</style>
    </main>
  );
};

export default Home;
