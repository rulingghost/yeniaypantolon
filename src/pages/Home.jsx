import React, { useMemo, useEffect } from 'react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Truck, ShieldCheck, RefreshCcw, CreditCard, ArrowRight, Scissors, Ruler, Droplets } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { Link } from 'react-router-dom';
import CountdownBanner from '../components/CountdownBanner';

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
      <section style={{ padding: '12rem 0', background: '#000', color: 'white' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '8rem', alignItems: 'center' }}>
             <div>
                <motion.span 
                   initial={{ opacity: 0 }}
                   whileInView={{ opacity: 1 }}
                   viewport={{ once: true }}
                   style={{ color: 'var(--accent)', fontWeight: 800, letterSpacing: '5px', fontSize: '0.8rem' }}
                >
                    FELSEFEMİZ
                </motion.span>
                <h2 style={{ fontSize: '4rem', marginTop: '2rem', lineHeight: 1 }}>Zamanın <br /> Ötesinde <br /> Bir Duruş.</h2>
             </div>
             <div>
                <p style={{ fontSize: '1.4rem', lineHeight: 1.8, fontWeight: 300, opacity: 0.8 }}>
                    Yeniay olarak sadece pantolon üretmiyoruz; her bir dikişte konforu ve stili harmanlıyoruz. Seçilmiş kumaşlar ve usta ellerin dokunuşuyla her parça bir sanat eserine dönüşüyor.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', marginTop: '4rem' }}>
                    <div>
                        <h4 style={{ color: 'var(--accent)', fontSize: '2.5rem', marginBottom: '0.5rem' }}>150+</h4>
                        <p style={{ fontSize: '0.8rem', opacity: 0.5, letterSpacing: '2px' }}>BAYİ AĞI</p>
                    </div>
                    <div>
                        <h4 style={{ color: 'var(--accent)', fontSize: '2.5rem', marginBottom: '0.5rem' }}>29 YIL</h4>
                        <p style={{ fontSize: '0.8rem', opacity: 0.5, letterSpacing: '2px' }}>TECRÜBE</p>
                    </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Featured Grid */}
      <section style={{ padding: '10rem 0' }}>
        <div className="container">
          <header style={{ textAlign: 'center', marginBottom: '8rem' }}>
             <h2 className="section-title">Haftanın Seçkisi</h2>
             <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>Tasarımlarımızdaki ince detayları ve her bedende mükemmel duruşu keşfedin.</p>
          </header>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
            gap: '4rem 2rem' 
          }}>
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
      <section style={{ height: '90vh', position: 'relative', overflow: 'hidden' }}>
         <img 
            src="https://images.unsplash.com/photo-1598454061631-420244ba582d?auto=format&fit=crop&q=80&w=2500" 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
         />
         <div style={{ position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.7)', display: 'flex', alignItems: 'center' }}>
            <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem' }}>
                <div style={{ color: 'white' }}>
                    <h2 style={{ fontSize: '5rem', lineHeight: 1, marginBottom: '3rem' }}>Detaylardaki <br /><span style={{ color: 'var(--accent)' }}>Mükemmellik.</span></h2>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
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
      <section style={{ padding: '10rem 0', background: '#fafafa' }}>
        <div className="container">
           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '6rem' }}>
              <div>
                <h2 style={{ fontSize: '3.5rem' }}>Yeni Gelenler</h2>
                <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>Sezonun en taze parçalarıyla tanışın.</p>
              </div>
              <Link to="/koleksiyon" style={{ fontWeight: 800, letterSpacing: '2px', borderBottom: '2px solid var(--accent)', paddingBottom: '0.5rem' }}>KOLEKSİYONA GİT</Link>
           </div>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
            gap: '4rem 2rem' 
          }}>
            {newArrivals.map((p, i) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid - Modern Layout */}
      <section style={{ padding: '8rem 0', background: 'white', borderTop: '1px solid #f0f0f0' }}>
        <div className="container">
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
            gap: '4rem' 
          }}>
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
    </main>
  );
};

export default Home;
