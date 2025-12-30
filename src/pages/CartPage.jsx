import React from 'react';
import { useProducts } from '../context/ProductContext';
import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, Minus, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

const CartPage = () => {
  const { cart, removeFromCart, updateCartQuantity } = useProducts();
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = subtotal > 1000 ? 0 : 49.90;

  if (cart.length === 0) {
    return (
      <div style={{ padding: '10rem 0', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
          <div style={{ background: '#f1f5f9', padding: '3rem', borderRadius: '50%', color: '#94a3b8' }}>
            <ShoppingBag size={64} />
          </div>
        </div>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Sepetiniz Boş</h2>
        <p style={{ color: '#64748b', marginBottom: '3rem' }}>Görünüşe göre henüz sepetinize bir ürün eklememişsiniz.</p>
        <Link to="/" className="btn-primary">ALIŞVERİŞE BAŞLA</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: '6rem 0', background: '#f8fafc', minHeight: '100vh' }}>
      <div className="container">
        <h1 style={{ fontSize: '2.5rem', marginBottom: '3rem' }}>Alışveriş Sepeti ({cart.length})</h1>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '2.5rem', alignItems: 'start' }}>
          {/* List */}
          <div style={{ background: 'white', borderRadius: '15px', padding: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>
            {cart.map((item, index) => (
              <motion.div 
                layout
                key={`${item.id}-${item.size}-${item.color}`}
                style={{ 
                  display: 'flex', 
                  gap: '2rem', 
                  padding: '2rem 0', 
                  borderBottom: index === cart.length - 1 ? 'none' : '1px solid #f1f5f9' 
                }}
              >
                <div style={{ width: '120px', height: '160px', borderRadius: '8px', overflow: 'hidden', flexShrink: 0 }}>
                  <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                      <h3 style={{ fontSize: '1.2rem', color: 'var(--primary)' }}>{item.name}</h3>
                      <button onClick={() => removeFromCart(index)} style={{ color: '#ef4444' }}><Trash2 size={20} /></button>
                    </div>
                    <div style={{ display: 'flex', gap: '1.5rem', marginTop: '0.8rem', color: '#64748b', fontSize: '0.9rem' }}>
                      <span>Beden: <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{item.size}</span></span>
                      <span>Renk: <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{item.color}</span></span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #e2e8f0', borderRadius: '4px' }}>
                      <button onClick={() => updateCartQuantity(index, -1)} style={{ padding: '0.5rem 1rem' }}><Minus size={14} /></button>
                      <span style={{ padding: '0 1rem', fontWeight: 600 }}>{item.quantity}</span>
                      <button onClick={() => updateCartQuantity(index, 1)} style={{ padding: '0.5rem 1rem' }}><Plus size={14} /></button>
                    </div>
                    <span style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--primary)' }}>₺{item.price * item.quantity}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Summary */}
          <div style={{ position: 'sticky', top: '100px' }}>
            <div style={{ background: 'white', borderRadius: '15px', padding: '2.5rem', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '2rem' }}>Sipariş Özeti</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#64748b' }}>
                  <span>Ara Toplam</span>
                  <span style={{ color: 'var(--primary)', fontWeight: 600 }}>₺{subtotal.toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#64748b' }}>
                  <span>Kargo Ücreti</span>
                  <span style={{ color: shipping === 0 ? '#10b981' : 'var(--primary)', fontWeight: 600 }}>
                    {shipping === 0 ? 'Ücretsiz' : `₺${shipping.toFixed(2)}`}
                  </span>
                </div>
                {shipping > 0 && (
                  <div style={{ background: 'rgba(194, 163, 115, 0.1)', padding: '1rem', borderRadius: '8px', fontSize: '0.8rem', color: 'var(--accent)' }}>
                    ₺{(1000 - subtotal).toFixed(2)} daha ekle, kargo bedava olsun!
                  </div>
                )}
              </div>

              <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '1.5rem', marginBottom: '2.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                  <span style={{ fontWeight: 600 }}>Toplam</span>
                  <span style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--primary)' }}>₺{(subtotal + shipping).toFixed(2)}</span>
                </div>
                <p style={{ fontSize: '0.75rem', color: '#94a3b8', textAlign: 'right', marginTop: '0.5rem' }}>KDV Dahil</p>
              </div>

              <Link 
                to="/checkout" 
                className="btn-primary" 
                style={{ width: '100%', textAlign: 'center', padding: '1.2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}
              >
                ÖDEMEYE GEÇ <ArrowRight size={20} />
              </Link>

              <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', fontSize: '0.85rem', color: '#64748b' }}>
                    <div style={{ background: '#f8fafc', padding: '0.5rem', borderRadius: '50%' }}>🛡️</div>
                    Güvenli Ödeme Altyapısı
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', fontSize: '0.85rem', color: '#64748b' }}>
                    <div style={{ background: '#f8fafc', padding: '0.5rem', borderRadius: '50%' }}>↩️</div>
                    14 Gün İçinde Kolay İade
                  </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
