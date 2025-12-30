import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const CountdownBanner = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 2,
    minutes: 45,
    seconds: 30
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { hours: prev.hours, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section style={{ background: 'var(--accent)', color: 'white', padding: '1rem 0' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '2.5rem', flexWrap: 'wrap' }}>
         <p style={{ fontWeight: 700, letterSpacing: '2px', fontSize: '0.9rem' }}>GECE SÜRPRİZİ: SEPETTE %20 EK İNDİRİM</p>
         <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
               <span style={{ fontSize: '1.4rem', fontWeight: 800 }}>0{timeLeft.hours}</span>
               <span style={{ fontSize: '0.6rem', opacity: 0.8, fontWeight: 700 }}>SAAT</span>
            </div>
            <span style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '0.8rem' }}>:</span>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
               <span style={{ fontSize: '1.4rem', fontWeight: 800 }}>{timeLeft.minutes < 10 ? `0${timeLeft.minutes}` : timeLeft.minutes}</span>
               <span style={{ fontSize: '0.6rem', opacity: 0.8, fontWeight: 700 }}>DAKİKA</span>
            </div>
            <span style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '0.8rem' }}>:</span>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
               <span style={{ fontSize: '1.4rem', fontWeight: 800 }}>{timeLeft.seconds < 10 ? `0${timeLeft.seconds}` : timeLeft.seconds}</span>
               <span style={{ fontSize: '0.6rem', opacity: 0.8, fontWeight: 700 }}>SANİYE</span>
            </div>
         </div>
      </div>
    </section>
  );
};

export default CountdownBanner;
