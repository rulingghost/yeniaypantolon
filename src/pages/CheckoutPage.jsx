import React, { useState } from 'react';
import { useProducts } from '../context/ProductContext';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, CreditCard, ShieldCheck, Truck, CheckCircle2, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

const CheckoutPage = () => {
  const { cart, completeOrder } = useProducts();
  const navigate = useNavigate();
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    paymentMethod: 'credit_card'
  });

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = subtotal > 1500 ? 0 : 49.90;
  const total = subtotal + shipping;

  const handleSubmit = (e) => {
    e.preventDefault();
    completeOrder(formData);
    // setBagCount(0); // This is handled in context
    setIsSuccess(true);
  };

  if (cart.length === 0 && !isSuccess) {
    return (
      <div style={{ padding: '15rem 0', textAlign: 'center', background: 'white', minHeight: '80vh' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', fontFamily: 'Playfair Display' }}>Sepetiniz Boş</h2>
        <p style={{ color: '#666', marginBottom: '3rem' }}>Sepetinizde henüz ürün bulunmuyor.</p>
        <button onClick={() => navigate('/')} className="btn-primary">ALIŞVERİŞE BAŞLA</button>
      </div>
    );
  }

  if (isSuccess) {
    return (
      <div style={{ padding: '10rem 0', textAlign: 'center', background: 'white', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="container" style={{ maxWidth: '600px' }}>
          <motion.div 
            initial={{ scale: 0 }} 
            animate={{ scale: 1 }} 
            transition={{ type: 'spring', damping: 15 }}
            style={{ color: 'var(--accent)', marginBottom: '3rem', display: 'flex', justifyContent: 'center' }}
          >
            <CheckCircle2 size={120} />
          </motion.div>
          <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', fontFamily: 'Playfair Display' }}>Siparişiniz Alındı!</h1>
          <p style={{ color: '#64748b', fontSize: '1.3rem', marginBottom: '4rem', lineHeight: 1.6 }}>
            Teşekkür ederiz. Siparişiniz başarıyla alındı ve atölyemize iletildi. Detayları e-posta adresinize gönderdik.
          </p>
          <button onClick={() => navigate('/')} className="btn-primary" style={{ padding: '1.5rem 4rem' }}>
            ANASAYFAYA DÖN
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '8rem 0', background: '#fafafa', minHeight: '100vh' }}>
      <div className="container">
        <header style={{ marginBottom: '5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <button onClick={() => navigate('/cart')} style={{ color: '#111', padding: '0.8rem', background: 'white', borderRadius: '50%', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}><ChevronLeft size={24} /></button>
          <div>
             <span style={{ fontSize: '0.8rem', letterSpacing: '2px', color: '#999', fontWeight: 700 }}>CHECKOUT</span>
             <h1 style={{ fontSize: '2.5rem', fontFamily: 'Playfair Display', lineHeight: 1 }}>Ödeme ve Teslimat</h1>
          </div>
        </header>

        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: '5rem' }}>
          {/* Checkout Form */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            {/* Step 1: Contact */}
            <section style={{ background: 'white', padding: '3.5rem', borderRadius: '0px', border: '1px solid #f0f0f0' }}>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '1rem', fontFamily: 'Playfair Display', letterSpacing: '1px' }}>
                <span style={{ width: '32px', height: '32px', background: 'var(--primary)', color: 'white', borderRadius: '0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', fontWeight: 600 }}>1</span>
                İLETİŞİM BİLGİLERİ
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                <div>
                  <label className="label">ADINIZ</label>
                  <input required className="input" type="text" onChange={e => setFormData({...formData, firstName: e.target.value})} />
                </div>
                <div>
                  <label className="label">SOYADINIZ</label>
                  <input required className="input" type="text" onChange={e => setFormData({...formData, lastName: e.target.value})} />
                </div>
                <div style={{ gridColumn: 'span 2' }}>
                  <label className="label">E-POSTA ADRESİ</label>
                  <input required className="input" type="email" onChange={e => setFormData({...formData, email: e.target.value})} />
                </div>
                <div style={{ gridColumn: 'span 2' }}>
                  <label className="label">TELEFON NUMARASI</label>
                  <input required className="input" type="tel" onChange={e => setFormData({...formData, phone: e.target.value})} />
                </div>
              </div>
            </section>

            {/* Step 2: Shipping */}
            <section style={{ background: 'white', padding: '3.5rem', borderRadius: '0px', border: '1px solid #f0f0f0' }}>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '1rem', fontFamily: 'Playfair Display', letterSpacing: '1px' }}>
                <span style={{ width: '32px', height: '32px', background: 'var(--primary)', color: 'white', borderRadius: '0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', fontWeight: 600 }}>2</span>
                TESLİMAT ADRESİ
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div>
                  <label className="label">ŞEHİR / İLÇE</label>
                  <input required className="input" type="text" onChange={e => setFormData({...formData, city: e.target.value})} />
                </div>
                <div>
                  <label className="label">AÇIK ADRES</label>
                  <textarea required className="input" rows="4" onChange={e => setFormData({...formData, address: e.target.value})}></textarea>
                </div>
              </div>
            </section>

            {/* Step 3: Payment */}
            <section style={{ background: 'white', padding: '3.5rem', borderRadius: '0px', border: '1px solid #f0f0f0' }}>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '1rem', fontFamily: 'Playfair Display', letterSpacing: '1px' }}>
                <span style={{ width: '32px', height: '32px', background: 'var(--primary)', color: 'white', borderRadius: '0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem', fontWeight: 600 }}>3</span>
                ÖDEME
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <label style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '1.5rem', 
                  padding: '2rem', 
                  border: '1px solid #111', 
                  cursor: 'pointer',
                  background: '#fcfcfc'
                }}>
                  <input type="radio" name="payment" defaultChecked style={{ accentColor: 'var(--primary)', transform: 'scale(1.2)' }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 700, fontSize: '1rem', letterSpacing: '1px' }}>KREDİ / BANKA KARTI</p>
                    <p style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '0.3rem' }}>Güvenli 3D Secure ödeme altyapısı.</p>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                     <CreditCard size={28} />
                  </div>
                </label>
                <label style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '1.5rem', 
                  padding: '2rem', 
                  border: '1px solid #e2e8f0', 
                  cursor: 'not-allowed',
                  opacity: 0.5
                }}>
                  <input type="radio" name="payment" disabled />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 700, fontSize: '1rem', letterSpacing: '1px' }}>KAPIDA ÖDEME</p>
                    <p style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '0.3rem' }}>Şu an bakımda.</p>
                  </div>
                </label>
              </div>
            </section>
          </div>

          {/* Sticky Summary */}
          <div style={{ position: 'sticky', top: '120px', height: 'fit-content' }}>
            <div style={{ background: '#111', padding: '3rem', color: 'white' }}>
              <h4 style={{ fontSize: '1.6rem', marginBottom: '2.5rem', fontFamily: 'Playfair Display' }}>Sipariş Özeti</h4>
              
              <div style={{ maxHeight: '300px', overflowY: 'auto', marginBottom: '2rem', paddingRight: '0.5rem' }}>
                {cart.map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    <img src={item.image} style={{ width: '60px', height: '80px', objectFit: 'cover' }} />
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: '0.9rem', fontWeight: 600, fontFamily: 'Playfair Display', letterSpacing: '1px' }}>{item.name}</p>
                      <p style={{ fontSize: '0.75rem', color: '#999', marginTop: '0.5rem' }}>{item.size} / {item.color} x {item.quantity}</p>
                    </div>
                    <span style={{ fontWeight: 600 }}>₺{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', marginBottom: '2.5rem', fontSize: '0.95rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#ccc' }}>
                  <span>Ara Toplam</span>
                  <span>₺{subtotal.toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#ccc' }}>
                  <span>Kargo</span>
                  <span style={{ color: shipping === 0 ? 'var(--accent)' : 'inherit' }}>
                    {shipping === 0 ? 'ÜCRETSİZ' : `₺${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1.5rem', marginTop: '0.5rem', display: 'flex', justifyContent: 'space-between', fontSize: '1.6rem', fontWeight: 700, fontFamily: 'Playfair Display' }}>
                  <span>Toplam</span>
                  <span style={{ color: 'var(--accent)' }}>₺{total.toFixed(2)}</span>
                </div>
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', padding: '1.5rem', background: 'white', color: 'black' }}>
                ÖDEMEYİ TAMAMLA
              </button>

              <div style={{ marginTop: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.75rem', color: '#666', textAlign: 'center' }}>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', justifyContent: 'center' }}>
                  <Lock size={14} /> Ödemeniz 256-bit SSL ile korunmaktadır.
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>

      <style>{`
        .label { display: block; font-size: 0.75rem; font-weight: 800; letter-spacing: 2px; margin-bottom: 0.8rem; color: #111; }
        .input { width: 100%; padding: 1.2rem; background: #fcfcfc; border: 1px solid #e2e8f0; outline: none; transition: all 0.3s; font-family: 'Outfit'; font-size: 1rem; }
        .input:focus { border-color: #111; background: white; }
      `}</style>
    </div>
  );
};

export default CheckoutPage;
