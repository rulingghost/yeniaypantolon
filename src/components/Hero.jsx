import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MousePointer2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 800], [0, 250]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section ref={containerRef} style={{ 
      height: '110vh', 
      position: 'relative', 
      overflow: 'hidden',
      background: '#000',
      display: 'flex',
      alignItems: 'center'
    }}>
      {/* Immersive Parallax Background */}
      <motion.div style={{ 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        width: '100%', 
        height: '120%',
        zIndex: 1,
        y: y1,
        opacity
      }}>
        <img 
          src="https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&q=95&w=2500" 
          alt="Luxury Fashion Hero" 
          style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.7 }}
        />
        <div style={{ 
          position: 'absolute', 
          inset: 0, 
          background: 'radial-gradient(circle at 20% 50%, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 60%, rgba(0,0,0,0.9) 100%)' 
        }}></div>
      </motion.div>

      {/* Hero Content */}
      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ maxWidth: '900px' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
             <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <span style={{ height: '1px', width: '50px', background: 'var(--accent)' }}></span>
                <span style={{ 
                    color: 'var(--accent)', 
                    textTransform: 'uppercase', 
                    letterSpacing: '5px', 
                    fontSize: '0.8rem', 
                    fontWeight: 800
                }}>
                    ESTABLISHED 1995
                </span>
             </div>

             <h1 style={{ 
                 fontSize: 'clamp(4rem, 8vw, 7.5rem)', 
                 color: 'white', 
                 lineHeight: 0.9,
                 marginBottom: '3rem',
                 fontFamily: 'Playfair Display'
             }}>
                KUSURSUZ <br />
                <span style={{ fontStyle: 'italic', fontWeight: '400' }}>HİSSEDİN.</span>
             </h1>

             <p style={{ 
                 fontSize: '1.4rem', 
                 color: 'white', 
                 opacity: 0.7, 
                 maxWidth: '600px', 
                 marginBottom: '4rem',
                 fontWeight: 300
             }}>
                Modern erkeğin zamansız duruşu. El işçiliği detaylar ve dünya standartlarında kumaşlarla hazırlanan yeni pantolon serisi.
             </p>

             <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                <Link to="/koleksiyon" className="btn-primary" style={{ background: 'var(--bg)', color: 'var(--primary)', padding: '1.5rem 4rem' }}>
                    KOLEKSİYONU GÖR <ArrowRight size={20} />
                </Link>
                <Link to="/toptan" className="btn-outline" style={{ border: '1px solid rgba(255,255,255,0.3)', color: 'white', padding: '1.5rem 4rem' }}>
                    TOPTAN SATIŞ
                </Link>
             </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Info */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        style={{ 
            position: 'absolute', 
            bottom: '4rem', 
            right: '4rem', 
            zIndex: 10,
            textAlign: 'right',
            color: 'white'
        }}
      >
        <p style={{ fontSize: '0.7rem', letterSpacing: '3px', opacity: 0.5, marginBottom: '0.5rem' }}>LATEST CAMPAIGN</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
           <span style={{ fontStyle: 'italic', fontSize: '1.2rem' }}>Winter Noir '24</span>
           <div style={{ width: '40px', height: '1px', background: 'white' }}></div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{ 
            position: 'absolute', 
            bottom: '4rem', 
            left: '4rem', 
            zIndex: 10,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1rem'
        }}
      >
        <div style={{ width: '1px', height: '80px', background: 'linear-gradient(to bottom, rgba(255,255,255,0), white)' }}></div>
        <span style={{ writingMode: 'vertical-rl', color: 'white', fontSize: '0.7rem', letterSpacing: '4px', opacity: 0.5 }}>SCROLL</span>
      </motion.div>
    </section>
  );
};

export default Hero;
