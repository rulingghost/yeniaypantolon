import React from 'react';
import { motion } from 'framer-motion';
import { Scissors, Ruler, Users, Globe, Award, ShieldCheck } from 'lucide-react';

const AboutPage = () => {
  return (
    <div style={{ background: 'white', minHeight: '100vh', paddingTop: '10rem' }}>
      <div className="container">
        {/* Intro Section */}
        <section style={{ marginBottom: '15rem', display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '8rem', alignItems: 'center' }}>
           <div>
              <motion.span 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{ color: 'var(--accent)', fontWeight: 800, letterSpacing: '8px', fontSize: '0.8rem', textTransform: 'uppercase' }}
              >
                  TARİHÇEMİZ
              </motion.span>
              <h1 style={{ fontSize: '5rem', marginTop: '2rem', marginBottom: '3rem', lineHeight: 1 }}>Zanaat, <br />Tutku ve <br />Zarafet.</h1>
              <p style={{ fontSize: '1.4rem', lineHeight: 1.8, color: '#666', fontWeight: 300 }}>
                 1995 yılında İstanbul'un kalbinde kurulan Yeniay Giyim, küçük bir terzi atölyesinden Türkiye'nin öncü erkek pantolon üreticilerinden birine dönüştü. Geçen 29 yıl boyunca tek bir şeye odaklandık: Kusursuz pantolonu üretmek.
              </p>
           </div>
           <div style={{ position: 'relative', height: '800px', width: '100%' }}>
              <img 
                src="https://images.unsplash.com/photo-1558227691-41ea7811684c?auto=format&fit=crop&q=80&w=1200" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div style={{ position: 'absolute', bottom: '-4rem', left: '-4rem', background: 'var(--primary)', color: 'white', padding: '4rem', width: '300px' }}>
                 <p style={{ fontSize: '3rem', fontWeight: 900, color: 'var(--accent)' }}>29</p>
                 <p style={{ letterSpacing: '3px', fontSize: '0.7rem', fontWeight: 800 }}>HAUTE COUTURE YILLARI</p>
              </div>
           </div>
        </section>

        {/* Vision Grid */}
        <section style={{ marginBottom: '15rem' }}>
           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '4rem' }}>
              {[
                { icon: <Scissors />, title: 'Usta Eller', desc: 'Her ürünümüz, geleneksel terzilik tekniklerini modern teknolojiyle birleştiren ustalarımız tarafından kontrol edilir.' },
                { icon: <Award />, title: 'Saf Kalite', desc: 'İtalya ve Türkiye\'nin en seçkin fabrikalarından tedarik edilen üst segment kumaşları kullanıyoruz.' },
                { icon: <Globe />, title: 'Global Vizyon', desc: 'Sadece yerel değil, global moda trendlerini takip ediyor ve bayilerimize sunuyoruz.' }
              ].map((item, i) => (
                <div key={i} style={{ textAlign: 'center', padding: '4rem', background: '#fafafa' }}>
                   <div style={{ color: 'var(--accent)', marginBottom: '2rem', display: 'flex', justifyContent: 'center' }}>{item.icon}</div>
                   <h4 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>{item.title}</h4>
                   <p style={{ color: '#666', fontSize: '1rem', lineHeight: 1.8 }}>{item.desc}</p>
                </div>
              ))}
           </div>
        </section>

        {/* Manufacturing Section */}
        <section style={{ marginBottom: '15rem' }}>
           <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8rem' }}>
              <div style={{ textAlign: 'center', maxWidth: '800px' }}>
                 <h2 style={{ fontSize: '3.5rem', marginBottom: '2rem' }}>Kendi Atölyelerimiz, <br />Sizin Güveniniz.</h2>
                 <p style={{ color: '#666', fontSize: '1.2rem', fontWeight: 300 }}>Üretimin her aşamasını kendi bünyemizde gerçekleştirerek kaliteyi garanti altına alıyoruz. Tasarımdan lojistiğe her adımda YENIAY standardı mevcuttur.</p>
              </div>
           </div>
           
           <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '2rem', height: '600px' }}>
              <img src="https://images.unsplash.com/photo-1524311100062-7e045bb62744?auto=format&fit=crop&q=80&w=1200" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <img src="https://images.unsplash.com/photo-1594932224823-77abb60c7f1a?auto=format&fit=crop&q=80&w=1200" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
           </div>
        </section>

        {/* CTA */}
        <section style={{ background: '#050505', color: 'white', padding: '10rem 0', textAlign: 'center', marginBottom: '10rem' }}>
           <h2 style={{ fontSize: '4rem', marginBottom: '3rem' }}>Koleksiyonumuza <br /> Göz Atın.</h2>
           <Link to="/koleksiyon" className="btn-primary" style={{ background: 'var(--accent)' }}>KEŞFETMEYE BAŞLA</Link>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;
