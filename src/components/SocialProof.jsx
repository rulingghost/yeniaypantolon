import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, X } from 'lucide-react';

const SocialProof = () => {
  const [currentNotification, setCurrentNotification] = useState(null);
  
  const notifications = [
    { name: 'Ahmet Y.', city: 'İstanbul', product: 'Premium Kumaş Pantolon', time: '2 dakika önce' },
    { name: 'Mehmet S.', city: 'Ankara', product: 'Slim Fit Jean', time: '5 dakika önce' },
    { name: 'Can K.', city: 'İzmir', product: 'Fitilli Kadife Pantolon', time: '12 dakika önce' },
    { name: 'Mustafa T.', city: 'Bursa', product: 'Modern Chino', time: '15 dakika önce' }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      const random = Math.floor(Math.random() * notifications.length);
      setCurrentNotification(notifications[random]);
      
      setTimeout(() => {
        setCurrentNotification(null);
      }, 5000);
    }, 15000);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {currentNotification && (
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          style={{
            position: 'fixed',
            bottom: '2rem',
            left: '2rem',
            background: 'white',
            padding: '1rem 1.5rem',
            borderRadius: '16px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
            display: 'flex',
            alignItems: 'center',
            gap: '1.2rem',
            zIndex: 5000,
            maxWidth: '350px'
          }}
        >
          <div style={{ 
            width: '45px', 
            height: '45px', 
            background: 'var(--accent)', 
            borderRadius: '12px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            color: 'white'
          }}>
            <ShoppingBag size={22} />
          </div>
          <div style={{ flex: 1 }}>
             <p style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.2rem' }}>
               {currentNotification.name} <span style={{ fontWeight: 400, opacity: 0.6 }}>({currentNotification.city})</span>
             </p>
             <p style={{ fontSize: '0.8rem', color: '#64748b' }}>
               {currentNotification.product} satın aldı!
             </p>
             <p style={{ fontSize: '0.7rem', color: 'var(--accent)', fontWeight: 600, marginTop: '0.2rem' }}>
               {currentNotification.time}
             </p>
          </div>
          <button 
            onClick={() => setCurrentNotification(null)}
            style={{ padding: '0.4rem', color: '#cbd5e1' }}
          >
            <X size={16} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SocialProof;
