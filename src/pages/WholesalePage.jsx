import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, Mail, Phone, Send, CheckCircle2, FileText, Users, Globe2, Briefcase } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { Link } from 'react-router-dom';

const WholesalePage = () => {
  const { addToast } = useProducts();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
        setLoading(false);
        setSubmitted(true);
        addToast('Başvurunuz alındı. B2B ekibimiz en kısa sürede dönüş yapacaktır.');
    }, 1500);
  };

  return (
    <div style={{ background: '#fcfcfc', minHeight: '100vh', paddingTop: '8rem' }}>
      {/* Cinematic Hero */}
      <section style={{ position: 'relative', height: '60vh', minHeight: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', marginBottom: '8rem' }}>
         <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2000" 
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
         />
         <div style={{ position: 'absolute', inset: 0, background: 'rgba(5,5,5,0.6)' }} />
         
         <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center', color: 'white' }}>
            <motion.span 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ display: 'block', letterSpacing: '6px', fontSize: '0.9rem', fontWeight: 800, marginBottom: '1.5rem', color: 'var(--accent)' }}
            >
                B2B PARTNERSHIP
            </motion.span>
            <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                style={{ fontSize: '5rem', fontFamily: 'Playfair Display', lineHeight: 1.1, marginBottom: '2rem' }}
            >
                Global İş Ortaklığı <br /> Programı.
            </motion.h1>
            <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                style={{ fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto', opacity: 0.9, fontWeight: 300, lineHeight: 1.8 }}
            >
                Yeniay kalitesini mağazanıza taşıyın. Türkiye'nin ve dünyanın önde gelen butikleriyle çalışıyor, modaya yön veriyoruz.
            </motion.p>
         </div>
      </section>

      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8rem', marginBottom: '10rem' }}>
           {/* Left Content */}
           <div>
              <h2 style={{ fontSize: '3rem', fontFamily: 'Playfair Display', marginBottom: '3rem', lineHeight: 1.2 }}>
                Neden YENIAY ile <br /> Çalışmalısınız?
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
                 {[
                   { icon: <Building2 size={32} />, title: 'Üretici Gücü', desc: 'Aracı komisyonları olmadan, doğrudan fabrikamızdan en iyi fiyatlarla tedarik imkanı.' },
                   { icon: <Globe2 size={32} />, title: 'İhracat Kalitesi', desc: 'Avrupa standartlarında üretim kalitesi ve uluslararası lojistik desteği.' },
                   { icon: <Briefcase size={32} />, title: 'Kurumsal Destek', desc: 'Size özel atanan satış temsilcisi ile 7/24 sipariş ve stok takibi.' },
                 ].map((item, i) => (
                   <div key={i} style={{ display: 'flex', gap: '2rem' }}>
                      <div style={{ minWidth: '60px', height: '60px', background: 'white', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)' }}>
                          {item.icon}
                      </div>
                      <div>
                         <h4 style={{ fontSize: '1.4rem', marginBottom: '0.8rem', fontFamily: 'Playfair Display' }}>{item.title}</h4>
                         <p style={{ color: '#64748b', lineHeight: 1.7 }}>{item.desc}</p>
                      </div>
                   </div>
                 ))}
              </div>

              <div style={{ marginTop: '5rem', padding: '3rem', background: '#111', color: 'white' }}>
                 <p style={{ fontSize: '1.5rem', fontFamily: 'Playfair Display', fontStyle: 'italic', marginBottom: '2rem' }}>
                    "Yeniay ile çalışmaya başladığımızdan beri pantolon kategorisindeki ciromuz %40 arttı. Kalite asla tesadüf değildir."
                 </p>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: '40px', height: '40px', background: '#333', borderRadius: '50%' }}></div>
                    <div>
                        <p style={{ fontSize: '0.85rem', fontWeight: 700 }}>AHMET YILMAZ</p>
                        <p style={{ fontSize: '0.7rem', opacity: 0.6 }}>YILMAZ GİYİM CEO</p>
                    </div>
                 </div>
              </div>
           </div>

           {/* Right Form */}
           <div style={{ position: 'relative' }}>
              <div style={{ background: 'white', padding: '4rem', boxShadow: '0 20px 60px rgba(0,0,0,0.05)', border: '1px solid #f1f5f9', position: 'sticky', top: '100px' }}>
                 {submitted ? (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center', padding: '6rem 0' }}>
                       <div style={{ width: '80px', height: '80px', background: '#ecfdf5', color: '#047857', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem' }}>
                          <CheckCircle2 size={40} />
                       </div>
                       <h3 style={{ fontSize: '2.2rem', fontFamily: 'Playfair Display', marginBottom: '1rem' }}>Başvurunuz Alındı</h3>
                       <p style={{ color: '#64748b', marginBottom: '3rem', lineHeight: 1.6 }}>
                          Kurumsal satış ekibimiz başvurunuzu inceleyip 24 saat içerisinde size özel fiyat listesi ile dönüş yapacaktır.
                       </p>
                       <Link to="/" className="btn-outline" style={{ display: 'inline-block' }}>ANASAYFAYA DÖN</Link>
                    </motion.div>
                 ) : (
                    <>
                      <div style={{ marginBottom: '3rem' }}>
                         <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#94a3b8', letterSpacing: '1px' }}>BAŞVURU FORMU</span>
                         <h3 style={{ fontSize: '2rem', fontFamily: 'Playfair Display', marginTop: '0.5rem' }}>İş Ortağımız Olun</h3>
                      </div>
                      
                      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                           <div>
                              <label className="b2b-label">ADINIZ</label>
                              <input required className="b2b-input" placeholder="Adınız" />
                           </div>
                           <div>
                              <label className="b2b-label">SOYADINIZ</label>
                              <input required className="b2b-input" placeholder="Soyadınız" />
                           </div>
                        </div>
                        
                        <div>
                           <label className="b2b-label">FİRMA ÜNVANI</label>
                           <input required className="b2b-input" placeholder="Şirketinizin tam adı" />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                           <div>
                              <label className="b2b-label">E-POSTA</label>
                              <input required type="email" className="b2b-input" placeholder="ornek@sirket.com" />
                           </div>
                           <div>
                              <label className="b2b-label">TELEFON</label>
                              <input required className="b2b-input" placeholder="0555 555 55 55" />
                           </div>
                        </div>

                        <div>
                           <label className="b2b-label">TALEP DETAYI / AYLIK ADET</label>
                           <textarea rows="4" className="b2b-input" placeholder="Hangi ürünlerle ilgileniyorsunuz? Tahmini aylık alım adediniz nedir?"></textarea>
                        </div>

                        <button 
                           type="submit" 
                           disabled={loading}
                           className="btn-primary" 
                           style={{ padding: '1.5rem', marginTop: '1rem', display: 'flex', justifyContent: 'center', gap: '1rem' }}
                        >
                           {loading ? 'GÖNDERİLİYOR...' : 'BAŞVURUYU GÖNDER'} 
                           {!loading && <Send size={20} />}
                        </button>
                        
                        <p style={{ fontSize: '0.75rem', color: '#94a3b8', textAlign: 'center', lineHeight: 1.5 }}>
                           Formu göndererek <a href="#" style={{ textDecoration: 'underline', color: '#64748b' }}>KVKK aydınlatma metnini</a> okuduğunuzu ve kabul ettiğinizi beyan edersiniz.
                        </p>
                      </form>
                    </>
                 )}
              </div>
           </div>
        </div>
      </div>

      <style>{`
         .b2b-label { display: block; font-size: 0.7rem; font-weight: 800; letter-spacing: 2px; color: #64748b; marginBottom: 0.8rem; }
         .b2b-input { width: 100%; border: none; border-bottom: 1px solid #e2e8f0; padding: 0.8rem 0; background: transparent; outline: none; transition: 0.3s; font-family: 'Outfit'; font-size: 1rem; color: #0f172a; }
         .b2b-input:focus { border-bottom-color: var(--accent); }
      `}</style>
    </div>
  );
};

export default WholesalePage;
