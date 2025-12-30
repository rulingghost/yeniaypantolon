import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Heart, ShieldCheck, Truck, RotateCcw, ChevronRight, Star, Share2, Info, Ruler, Scissors, Droplets } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, addToast } = useProducts();
  
  const product = useMemo(() => 
    products.find(p => p.id === parseInt(id)) || products[0]
  , [products, id]);

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [product]);

  const handleAddToCart = () => {
    if (!selectedSize) {
      addToast('Lütfen bir beden seçiniz.', 'error');
      return;
    }
    addToCart({
      ...product,
      size: selectedSize,
      color: selectedColor,
      quantity: quantity
    });
  };

  const tabs = [
    { id: 'description', label: 'Ürün Açıklaması', icon: <Info size={18} /> },
    { id: 'fabric', label: 'Kumaş & Kalıp', icon: <Scissors size={18} /> },
    { id: 'washing', label: 'Yıkama Bilgisi', icon: <Droplets size={18} /> },
    { id: 'sizechart', label: 'Beden Tablosu', icon: <Ruler size={18} /> }
  ];

  const relatedProducts = useMemo(() => 
    products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)
  , [products, product]);

  return (
    <div style={{ background: 'white', minHeight: '100vh', paddingTop: '4rem' }}>
      <div className="container">
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontSize: '0.85rem', marginBottom: '3rem' }}>
          <Link to="/">Ana Sayfa</Link> <ChevronRight size={14} />
          <span>{product.category}</span> <ChevronRight size={14} />
          <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{product.name}</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '6rem', marginBottom: '8rem' }}>
          {/* Gallery Area */}
          <div style={{ position: 'relative' }}>
             <div style={{ sticky: 'top', top: '120px' }}>
                <div style={{ borderRadius: '30px', overflow: 'hidden', background: '#f8fafc', aspectRatio: '3/4', boxShadow: '0 30px 60px rgba(0,0,0,0.05)' }}>
                  <img src={product.image} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={product.name} />
                </div>
                {product.discount && (
                  <div style={{ position: 'absolute', top: '2rem', left: '2rem', background: 'var(--accent)', color: 'white', padding: '0.6rem 1.2rem', borderRadius: '12px', fontWeight: 800 }}>
                    %{product.discount} İNDİRİM
                  </div>
                )}
             </div>
          </div>

          {/* Info Area */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ marginBottom: '3rem' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <span style={{ color: 'var(--accent)', fontWeight: 800, letterSpacing: '2px', textTransform: 'uppercase', fontSize: '0.85rem' }}>{product.sku}</span>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button onClick={() => setIsLiked(!isLiked)} style={{ color: isLiked ? '#ef4444' : '#64748b' }}><Heart fill={isLiked ? '#ef4444' : 'none'} size={22} /></button>
                    <button style={{ color: '#64748b' }}><Share2 size={22} /></button>
                  </div>
               </div>
               <h1 style={{ fontSize: '3.5rem', lineHeight: 1, marginBottom: '2rem' }}>{product.name}</h1>
               
               <div style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }}>
                  <span style={{ fontSize: '3rem', fontWeight: 900, color: 'var(--primary)' }}>₺{product.price.toLocaleString()}</span>
                  {product.oldPrice && (
                    <span style={{ textDecoration: 'line-through', color: '#cbd5e1', fontSize: '1.8rem' }}>₺{product.oldPrice.toLocaleString()}</span>
                  )}
               </div>
            </div>

            {/* Selection Section */}
            <div style={{ background: '#f8fafc', padding: '3rem', borderRadius: '30px', marginBottom: '4rem' }}>
               <div style={{ marginBottom: '2.5rem' }}>
                  <p style={{ fontWeight: 800, fontSize: '0.9rem', marginBottom: '1.5rem', opacity: 0.6 }}>RENK SEÇİMİ: {selectedColor}</p>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    {product.colors.map(color => (
                       <button 
                         key={color}
                         onClick={() => setSelectedColor(color)}
                         style={{ 
                            padding: '0.8rem 1.5rem', borderRadius: '14px', fontWeight: 700,
                            background: selectedColor === color ? 'var(--primary)' : 'white',
                            color: selectedColor === color ? 'white' : 'var(--primary)',
                            boxShadow: selectedColor === color ? '0 10px 20px rgba(15,23,42,0.1)' : 'none',
                            border: '1px solid #e2e8f0'
                         }}
                       >
                         {color}
                       </button>
                    ))}
                  </div>
               </div>

               <div style={{ marginBottom: '3rem' }}>
                  <p style={{ fontWeight: 800, fontSize: '0.9rem', marginBottom: '1.5rem', opacity: 0.6 }}>BEDEN SEÇİMİ</p>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1rem' }}>
                    {product.sizes.map(size => (
                       <button 
                         key={size}
                         onClick={() => setSelectedSize(size)}
                         style={{ 
                            height: '60px', borderRadius: '16px', fontWeight: 800,
                            background: selectedSize === size ? 'var(--accent)' : 'white',
                            color: selectedSize === size ? 'white' : 'var(--primary)',
                            border: '1px solid #e2e8f0',
                            transition: '0.3s'
                         }}
                       >
                         {size}
                       </button>
                    ))}
                  </div>
               </div>

               <div style={{ display: 'flex', gap: '1.5rem' }}>
                  <button 
                    onClick={handleAddToCart}
                    className="btn-primary" 
                    style={{ flex: 1, padding: '1.5rem', borderRadius: '18px', fontSize: '1.1rem' }}
                  >
                    <ShoppingCart size={20} /> SEPETE EKLE
                  </button>
                  <div style={{ display: 'flex', alignItems: 'center', background: 'white', borderRadius: '18px', border: '1px solid #e2e8f0', padding: '0 1rem' }}>
                     <button onClick={() => setQuantity(Math.max(1, quantity - 1))} style={{ width: '40px', fontSize: '1.5rem' }}>-</button>
                     <span style={{ width: '40px', textAlign: 'center', fontWeight: 800 }}>{quantity}</span>
                     <button onClick={() => setQuantity(quantity + 1)} style={{ width: '40px', fontSize: '1.5rem' }}>+</button>
                  </div>
               </div>
            </div>

            {/* Detailed Tabs */}
            <div style={{ marginBottom: '4rem' }}>
               <div style={{ display: 'flex', borderBottom: '1px solid #e2e8f0', gap: '2rem', marginBottom: '2.5rem' }}>
                  {tabs.map(tab => (
                    <button 
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      style={{ 
                        padding: '1rem 0', fontWeight: 700, fontSize: '0.9rem',
                        color: activeTab === tab.id ? 'var(--primary)' : '#94a3b8',
                        borderBottom: activeTab === tab.id ? '3px solid var(--accent)' : '3px solid transparent',
                        display: 'flex', alignItems: 'center', gap: '0.6rem'
                      }}
                    >
                      {tab.icon} {tab.label}
                    </button>
                  ))}
               </div>
               
               <div style={{ fontSize: '1.1rem', color: '#64748b', lineHeight: 1.8 }}>
                  {activeTab === 'description' && (
                    <p>{product.description}</p>
                  )}
                  {activeTab === 'fabric' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                       <p><strong>Kalıp:</strong> {product.fitting || 'Regular Fit'}</p>
                       <p><strong>Kumaş:</strong> {product.fabric || 'Premium Dokuma'}</p>
                       <p><strong>İçerik:</strong> {product.fabricDetail || '%100 Pamuk'}</p>
                    </div>
                  )}
                  {activeTab === 'washing' && (
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                       {(product.washingGuide || ['30 Derece hassas yıkama.']).map((item, i) => (
                         <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ width: '6px', height: '6px', background: 'var(--accent)', borderRadius: '50%' }}></div>
                            {item}
                         </li>
                       ))}
                    </ul>
                  )}
                  {activeTab === 'sizechart' && (
                    <div style={{ border: '1px solid #e2e8f0', borderRadius: '16px', padding: '2rem', textAlign: 'center' }}>
                       <p style={{ fontWeight: 800, marginBottom: '1rem' }}>PANTOLON BEDEN REHBERİ</p>
                       <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                          <tr style={{ borderBottom: '1px solid #f1f5f9', background: '#f8fafc' }}>
                             <th style={{ padding: '0.5rem' }}>Beden</th>
                             <th style={{ padding: '0.5rem' }}>Bel (cm)</th>
                             <th style={{ padding: '0.5rem' }}>Boy (cm)</th>
                          </tr>
                          <tr style={{ borderBottom: '1px solid #f1f5f9' }}><td>46</td><td>78-82</td><td>108</td></tr>
                          <tr style={{ borderBottom: '1px solid #f1f5f9' }}><td>48</td><td>82-86</td><td>109</td></tr>
                          <tr style={{ borderBottom: '1px solid #f1f5f9' }}><td>50</td><td>86-90</td><td>110</td></tr>
                       </table>
                    </div>
                  )}
               </div>
            </div>

            {/* Support Badges */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', paddingTop: '3rem', borderTop: '1px solid #f1f5f9' }}>
               <div style={{ textAlign: 'center' }}>
                  <Truck size={28} style={{ color: 'var(--accent)', marginBottom: '1rem' }} />
                  <p style={{ fontWeight: 800, fontSize: '0.85rem' }}>AYNI GÜN KARGO</p>
                  <p style={{ fontSize: '0.65rem', color: '#94a3b8' }}>15:00'e kadar sipariş verin.</p>
               </div>
               <div style={{ textAlign: 'center' }}>
                  <ShieldCheck size={28} style={{ color: 'var(--accent)', marginBottom: '1rem' }} />
                  <p style={{ fontWeight: 800, fontSize: '0.85rem' }}>%100 ORİJİNAL</p>
                  <p style={{ fontSize: '0.65rem', color: '#94a3b8' }}>Kendi atölyemizde üretim.</p>
               </div>
               <div style={{ textAlign: 'center' }}>
                  <RotateCcw size={28} style={{ color: 'var(--accent)', marginBottom: '1rem' }} />
                  <p style={{ fontWeight: 800, fontSize: '0.85rem' }}>DEĞİŞİM GARANTİSİ</p>
                  <p style={{ fontSize: '0.65rem', color: '#94a3b8' }}>Mağazalarımızdan değişim imkanı.</p>
               </div>
            </div>
          </div>
        </div>
        
        {/* Related Products */}
        <section style={{ paddingBottom: '10rem' }}>
           <h2 style={{ fontSize: '2.5rem', marginBottom: '4rem', textAlign: 'center' }}>İlginizi Çekebilecek Diğer Modeller</h2>
           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '3rem' }}>
              {relatedProducts.map(p => <ProductCard key={p.id} product={p} />)}
           </div>
        </section>
      </div>
    </div>
  );
};

export default ProductDetail;
