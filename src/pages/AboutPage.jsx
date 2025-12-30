import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Scissors, Ruler, Users, Globe, Award, ShieldCheck } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="about-page" style={{ background: 'white', minHeight: '100vh', paddingTop: '10rem' }}>
      <div className="container">
        {/* Intro Section */}
        <section className="about-intro">
           <div className="about-text">
              <motion.span 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{ color: 'var(--accent)', fontWeight: 800, letterSpacing: '8px', fontSize: '0.8rem', textTransform: 'uppercase' }}
              >
                  TARİHÇEMİZ
              </motion.span>
              <h1 className="about-h1">Zanaat, <br />Tutku ve <br />Zarafet.</h1>
              <p className="about-p">
                 1995 yılında İstanbul'un kalbinde kurulan Yeniay Giyim, küçük bir terzi atölyesinden Türkiye'nin öncü erkek pantolon üreticilerinden birine dönüştü. Geçen 29 yıl boyunca tek bir şeye odaklandık: Kusursuz pantolonu üretmek.
              </p>
           </div>
           <div className="about-image-wrapper">
              <img 
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1200" 
                alt="Production"
                className="about-main-img"
              />
              <div className="years-badge">
                 <p className="years-count">29</p>
                 <p className="years-text">HAUTE COUTURE YILLARI</p>
              </div>
           </div>
        </section>

        {/* Vision Grid */}
        <section style={{ marginBottom: '15rem' }}>
           <div className="vision-grid">
              {[
                { icon: <Scissors />, title: 'Usta Eller', desc: 'Her ürünümüz, geleneksel terzilik tekniklerini modern teknolojiyle birleştiren ustalarımız tarafından kontrol edilir.' },
                { icon: <Award />, title: 'Saf Kalite', desc: 'İtalya ve Türkiye\'nin en seçkin fabrikalarından tedarik edilen üst segment kumaşları kullanıyoruz.' },
                { icon: <Globe />, title: 'Global Vizyon', desc: 'Sadece yerel değil, global moda trendlerini takip ediyor ve bayilerimize sunuyoruz.' }
              ].map((item, i) => (
                <div key={i} className="vision-card">
                   <div style={{ color: 'var(--accent)', marginBottom: '2rem', display: 'flex', justifyContent: 'center' }}>{item.icon}</div>
                   <h4 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', fontFamily: 'Playfair Display' }}>{item.title}</h4>
                   <p style={{ color: '#666', fontSize: '1rem', lineHeight: 1.8 }}>{item.desc}</p>
                </div>
              ))}
           </div>
        </section>

        {/* Manufacturing Section */}
        <section style={{ marginBottom: '15rem' }}>
           <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8rem' }}>
              <div style={{ textAlign: 'center', maxWidth: '800px' }}>
                 <h2 className="manufacture-h2">Kendi Atölyelerimiz, <br />Sizin Güveniniz.</h2>
                 <p style={{ color: '#666', fontSize: '1.2rem', fontWeight: 300 }}>Üretimin her aşamasını kendi bünyemizde gerçekleştirerek kaliteyi garanti altına alıyoruz. Tasarımdan lojistiğe her adımda YENIAY standardı mevcuttur.</p>
              </div>
           </div>
           
           <div className="manufacture-images">
              <img src="https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&q=80&w=1200" alt="Factory" />
              <img src="https://images.unsplash.com/photo-1574672280600-4accfa5b6f98?auto=format&fit=crop&q=80&w=1200" alt="Production" />
           </div>
        </section>

        {/* CTA */}
        <section className="about-cta">
           <h2 className="cta-h2">Koleksiyonumuza <br /> Göz Atın.</h2>
           <Link to="/koleksiyon" className="btn-primary" style={{ background: 'var(--accent)' }}>KEŞFETMEYE BAŞLA</Link>
        </section>
      </div>

      <style>{`
        .about-intro {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 8rem;
          align-items: center;
          margin-bottom: 15rem;
        }
        .about-h1 { fontSize: 5rem; margin-top: 2rem; margin-bottom: 3rem; line-height: 1; }
        .about-p { fontSize: 1.4rem; line-height: 1.8; color: #666; font-weight: 300; }
        .about-image-wrapper { position: relative; height: 800px; width: 100%; }
        .about-main-img { width: 100%; height: 100%; object-fit: cover; }
        .years-badge { position: absolute; bottom: -4rem; left: -4rem; background: var(--primary); color: white; padding: 4rem; width: 300px; }
        .years-count { font-size: 3rem; font-weight: 900; color: var(--accent); }
        .years-text { letter-spacing: 3px; font-size: 0.7rem; font-weight: 800; }

        .vision-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4rem; }
        .vision-card { text-align: center; padding: 4rem; background: #fafafa; transition: 0.3s; }
        .vision-card:hover { transform: translateY(-10px); background: #f0f0f0; }

        .manufacture-h2 { font-size: 3.5rem; margin-bottom: 2rem; }
        .manufacture-images { display: grid; grid-template-columns: 1fr 1.5fr; gap: 2rem; height: 600px; }
        .manufacture-images img { width: 100%; height: 100%; object-fit: cover; }

        .about-cta { background: #050505; color: white; padding: 10rem 0; textAlign: center; margin-bottom: 10rem; }
        .cta-h2 { font-size: 4rem; margin-bottom: 3rem; }

        @media (max-width: 1024px) {
          .about-intro { grid-template-columns: 1fr; gap: 4rem; }
          .about-h1 { font-size: 3.5rem; }
          .about-image-wrapper { height: 500px; }
          .years-badge { left: 2rem; bottom: 2rem; padding: 2rem; width: auto; }
          .vision-grid { grid-template-columns: 1fr; }
          .manufacture-images { grid-template-columns: 1fr; height: auto; }
          .manufacture-images img { height: 300px; }
          .cta-h2 { font-size: 2.5rem; }
        }

        @media (max-width: 768px) {
          .about-page { padding-top: 6rem; }
          .about-h1 { font-size: 2.5rem; }
          .about-p { font-size: 1.1rem; }
          .manufacture-h2 { font-size: 2rem; }
        }
      `}</style>
    </div>
  );
};

export default AboutPage;
