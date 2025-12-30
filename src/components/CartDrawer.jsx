import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Trash2, ArrowRight, Minus, Plus } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { useNavigate } from 'react-router-dom';

const CartDrawer = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, updateCartQuantity } = useProducts();
  const navigate = useNavigate();

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(5, 5, 5, 0.6)',
              backdropFilter: 'blur(8px)',
              zIndex: 2000
            }}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              bottom: 0,
              width: '100%',
              maxWidth: '500px',
              background: 'white',
              zIndex: 2001,
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            {/* Header */}
            <div style={{ padding: '2.5rem', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ fontSize: '0.7rem', letterSpacing: '2px', fontWeight: 800, color: 'var(--accent)' }}>ALIŞVERİŞ SEPETİ</span>
                <h2 style={{ fontSize: '2rem', fontFamily: 'Playfair Display', marginTop: '0.5rem' }}>Sepetim ({cart.reduce((a,c) => a+c.quantity, 0)})</h2>
              </div>
              <button onClick={onClose} style={{ padding: '0.8rem', background: '#f8fafc', borderRadius: '50%', color: '#111', transition: '0.3s' }}>
                <X size={24} />
              </button>
            </div>

            {/* Content */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '2.5rem' }}>
              {cart.length === 0 ? (
                <div style={{ textAlign: 'center', marginTop: '8rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ width: '100px', height: '100px', background: '#f8fafc', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem' }}>
                    <ShoppingBag size={40} style={{ color: '#cbd5e1' }} />
                  </div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontFamily: 'Playfair Display' }}>Sepetiniz Boş</h3>
                  <p style={{ color: '#64748b', maxWidth: '250px', lineHeight: 1.6 }}>Henüz sepetinize bir ürün eklemediniz. Koleksiyonumuza göz atın.</p>
                  <button onClick={onClose} className="btn-primary" style={{ marginTop: '2.5rem', padding: '1.2rem 3rem' }}>KEŞFET</button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                  {cart.map((item, index) => (
                    <motion.div 
                        layout 
                        initial={{ opacity: 0, y: 20 }} 
                        animate={{ opacity: 1, y: 0 }}
                        key={`${item.id}-${item.size}`} 
                        style={{ display: 'flex', gap: '1.5rem' }}
                    >
                      <div style={{ width: '100px', height: '130px', flexShrink: 0, overflow: 'hidden' }}>
                        <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                            <h4 style={{ fontSize: '1rem', fontWeight: 600, fontFamily: 'Playfair Display', paddingRight: '1rem', lineHeight: 1.4 }}>{item.name}</h4>
                            <button onClick={() => removeFromCart(index)} style={{ color: '#ef4444', opacity: 0.6 }}><Trash2 size={16} /></button>
                          </div>
                          <p style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 500 }}>
                            {item.size} / {item.color}
                          </p>
                        </div>
                        
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                          <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #e2e8f0', padding: '0.3rem', gap: '1rem' }}>
                            <button onClick={() => updateCartQuantity(index, -1)} style={{ padding: '0.4rem', display: 'flex' }}><Minus size={14} /></button>
                            <span style={{ fontWeight: 600, fontSize: '0.9rem', width: '20px', textAlign: 'center' }}>{item.quantity}</span>
                            <button onClick={() => updateCartQuantity(index, 1)} style={{ padding: '0.4rem', display: 'flex' }}><Plus size={14} /></button>
                          </div>
                          <span style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--primary)' }}>₺{(item.price * item.quantity).toLocaleString()}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div style={{ padding: '2.5rem', background: '#fafafa', borderTop: '1px solid #f0f0f0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ color: '#64748b', fontWeight: 500 }}>Ara Toplam</span>
                  <span style={{ fontSize: '1rem', fontWeight: 600 }}>₺{subtotal.toLocaleString()}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                  <span style={{ fontSize: '1.2rem', fontFamily: 'Playfair Display', fontWeight: 700 }}>Genel Toplam</span>
                  <span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary)' }}>₺{subtotal.toLocaleString()}</span>
                </div>
                
                <button 
                  onClick={() => { navigate('/checkout'); onClose(); }}
                  className="btn-primary" 
                  style={{ width: '100%', padding: '1.4rem', display: 'flex', justifyContent: 'space-between', background: 'var(--primary)' }}
                >
                  <span>GÜVENLİ ÖDEME</span>
                  <ArrowRight size={20} />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
