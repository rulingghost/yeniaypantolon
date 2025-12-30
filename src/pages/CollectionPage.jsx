import React, { useState, useMemo } from 'react';
import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';
import { Filter, Search, SlidersHorizontal, ChevronDown, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CollectionPage = () => {
  const { products } = useProducts();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Hepsi');
  const [sortBy, setSortBy] = useState('newest');
  const [priceRange, setPriceRange] = useState(2500);

  const categories = ['Hepsi', 'Kumaş Pantolon', 'Kot Pantolon', 'Kadife Pantolon', 'Chino'];

  const filteredProducts = useMemo(() => {
    return products
      .filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            p.category.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'Hepsi' || p.category === selectedCategory;
        const matchesPrice = p.price <= priceRange;
        return matchesSearch && matchesCategory && matchesPrice;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        return b.id - a.id;
      });
  }, [products, searchTerm, selectedCategory, sortBy, priceRange]);

  return (
    <div style={{ padding: '8rem 0', background: 'white', minHeight: '100vh' }}>
      <div className="container">
        {/* Header Section */}
        <header style={{ textAlign: 'center', marginBottom: '6rem' }}>
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ 
              color: 'var(--accent)', 
              fontWeight: 800, 
              letterSpacing: '6px', 
              fontSize: '0.8rem', 
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: '1rem'
            }}
          >
            SONBAHAR / KIŞ 2024
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            style={{ fontSize: '4.5rem', marginBottom: '2rem', fontFamily: 'Playfair Display' }}
          >
            Tüm Koleksiyon
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            style={{ color: '#64748b', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto', fontWeight: 300, lineHeight: 1.8 }}
          >
            Modern erkeğin gardırobunu yeniden tanımlayan, üstün kumaş kalitesi ve kusursuz kalıplarla hazırlanan özel seçki.
          </motion.p>
        </header>

        {/* Minimalist Filter Bar */}
        <div style={{ 
          marginBottom: '5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '2rem',
          borderBottom: '1px solid #f1f5f9',
          paddingBottom: '2rem'
        }}>
           {/* Categories Tabs */}
           <div style={{ display: 'flex', gap: '2rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
              {categories.map(cat => (
                <button 
                  key={cat} 
                  onClick={() => setSelectedCategory(cat)}
                  style={{ 
                    fontSize: '0.9rem', 
                    fontWeight: selectedCategory === cat ? 700 : 400,
                    color: selectedCategory === cat ? 'var(--primary)' : '#94a3b8',
                    letterSpacing: '1px',
                    whiteSpace: 'nowrap',
                    position: 'relative'
                  }}
                >
                  {cat === 'Hepsi' ? 'TÜMÜ' : cat.toUpperCase()}
                  {selectedCategory === cat && (
                    <motion.div 
                      layoutId="underline" 
                      style={{ 
                        position: 'absolute', bottom: -10, left: 0, right: 0, height: '2px', background: 'var(--primary)' 
                      }} 
                    />
                  )}
                </button>
              ))}
           </div>

           {/* Right Actions */}
           <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
              <div style={{ position: 'relative' }}>
                 <Search size={18} style={{ position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                 <input 
                   placeholder="Ara..." 
                   value={searchTerm}
                   onChange={(e) => setSearchTerm(e.target.value)}
                   style={{ 
                     border: 'none', 
                     borderBottom: '1px solid #e2e8f0', 
                     padding: '0.5rem 0.5rem 0.5rem 2rem', 
                     outline: 'none',
                     width: '150px',
                     fontFamily: 'Outfit',
                     fontSize: '0.9rem'
                   }}
                 />
              </div>

              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                style={{ 
                  border: 'none', 
                  outline: 'none', 
                  fontWeight: 600, 
                  fontSize: '0.9rem', 
                  cursor: 'pointer',
                  color: 'var(--primary)'
                }}
              >
                 <option value="newest">Sırala: Yeniler</option>
                 <option value="price-low">Fiyat: Artan</option>
                 <option value="price-high">Fiyat: Azalan</option>
              </select>
           </div>
        </div>

        {/* Results Info */}
        <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'flex-end', fontSize: '0.8rem', color: '#94a3b8', letterSpacing: '1px' }}>
           {filteredProducts.length} DESIGNS FOUND
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
            gap: '5rem 3rem' 
          }}>
            <AnimatePresence>
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '10rem 0' }}>
            <SlidersHorizontal size={64} style={{ color: '#e2e8f0', marginBottom: '2rem' }} />
            <h2 style={{ fontSize: '2rem' }}>Eşleşen ürün bulunamadı.</h2>
            <button 
              onClick={() => { setSelectedCategory('Hepsi'); setSearchTerm(''); setPriceRange(2500); }} 
              style={{ marginTop: '2rem', color: 'var(--accent)', fontWeight: 700, textDecoration: 'underline' }}
            >
              Filtreleri Temizle
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CollectionPage;
