import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, ArrowRight, Package } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { Link } from 'react-router-dom';

const SearchModal = ({ isOpen, onClose }) => {
  const { products } = useProducts();
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    if (query.length < 2) return [];
    return products.filter(p => 
      p.name.toLowerCase().includes(query.toLowerCase()) || 
      p.category.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 5);
  }, [products, query]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.9)',
            backdropFilter: 'blur(10px)',
            zIndex: 3000,
            display: 'flex',
            justifyContent: 'center',
            paddingTop: '10vh'
          }}
        >
          <div style={{ width: '100%', maxWidth: '700px', padding: '0 2rem' }}>
            {/* Search Input */}
            <div style={{ position: 'relative', marginBottom: '3rem' }}>
              <input
                autoFocus
                type="text"
                placeholder="Ürün veya kategori arayın..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                style={{
                  width: '100%',
                  background: 'none',
                  border: 'none',
                  borderBottom: '2px solid rgba(255,255,255,0.2)',
                  color: 'white',
                  fontSize: '2.5rem',
                  padding: '1rem 0',
                  outline: 'none',
                  fontFamily: 'Playfair Display'
                }}
              />
              <button onClick={onClose} style={{ position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.5)' }}>
                <X size={32} />
              </button>
            </div>

            {/* Results */}
            <div style={{ color: 'white' }}>
              {query.length >= 2 ? (
                results.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <p style={{ opacity: 0.5, textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '2px' }}>Arama Sonuçları</p>
                    {results.map(product => (
                      <Link 
                        key={product.id} 
                        to={`/product/${product.id}`} 
                        onClick={onClose}
                        style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: '1.5rem', 
                          padding: '1rem', 
                          borderRadius: '12px',
                          background: 'rgba(255,255,255,0.05)',
                          transition: 'all 0.3s'
                        }}
                        className="search-result-item"
                      >
                        <img src={product.image} style={{ width: '50px', height: '65px', objectFit: 'cover', borderRadius: '4px' }} />
                        <div style={{ flex: 1 }}>
                          <h4 style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>{product.name}</h4>
                          <p style={{ opacity: 0.6, fontSize: '0.85rem' }}>{product.category} • ₺{product.price.toLocaleString()}</p>
                        </div>
                        <ArrowRight size={20} style={{ opacity: 0.3 }} />
                      </Link>
                    ))}
                    <Link to="/koleksiyon" onClick={onClose} style={{ textAlign: 'center', marginTop: '1rem', color: 'var(--accent)', fontWeight: 600 }}>TÜMÜNÜ GÖR</Link>
                  </div>
                ) : (
                  <div style={{ textAlign: 'center', padding: '4rem 0', opacity: 0.5 }}>
                    <Package size={48} style={{ marginBottom: '1rem' }} />
                    <p>Eşleşen ürün bulunamadı.</p>
                  </div>
                )
              ) : (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                   <p style={{ width: '100%', opacity: 0.5, marginBottom: '0.5rem' }}>Popüler Aramalar:</p>
                   {['Kot Pantolon', 'Siyah Kumaş', 'Kadife', 'Yeni Gelenler'].map(tag => (
                     <button 
                       key={tag} 
                       onClick={() => setQuery(tag)}
                       style={{ padding: '0.8rem 1.5rem', background: 'rgba(255,255,255,0.1)', borderRadius: '30px', color: 'white', fontSize: '0.9rem' }}
                     >
                        {tag}
                     </button>
                   ))}
                </div>
              )}
            </div>
          </div>

          <style>{`
            .search-result-item:hover { background: rgba(255,255,255,0.1) !important; transform: translateX(10px); }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SearchModal;
