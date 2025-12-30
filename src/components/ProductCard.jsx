import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Eye, Heart, X, Search } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { addToCart } = useProducts();
  const navigate = useNavigate();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      ...product,
      quantity: 1,
      size: product.sizes[0],
      color: product.colors[0]
    });
  };

  return (
    <motion.div 
      className="product-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ position: 'relative', cursor: 'pointer' }}
      onClick={() => navigate(`/product/${product.id}`)}
    >
      {/* Image Scale Container */}
      <div style={{ 
        position: 'relative', 
        aspectRatio: '3/4', 
        overflow: 'hidden', 
        background: '#f9f9f9',
        border: '1px solid #f0f0f0'
      }}>
        <motion.img 
          src={product.image} 
          alt={product.name} 
          animate={{ scale: isHovered ? 1.05 : 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
        />

        {/* Floating Icons */}
        <AnimatePresence>
          {isHovered && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              style={{ 
                position: 'absolute', 
                top: '1.5rem', 
                right: '1.5rem', 
                display: 'flex', 
                flexDirection: 'column', 
                gap: '1rem',
                zIndex: 10
              }}
            >
               <button className="icon-circle" onClick={(e) => { e.stopPropagation(); }}><Heart size={18} /></button>
               <button className="icon-circle" onClick={handleAddToCart}><ShoppingBag size={18} /></button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quick Add Overlay Mobile/Tablet or Bottom bar */}
        <motion.div 
           initial={{ y: '100%' }}
           animate={{ y: isHovered ? 0 : '100%' }}
           transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
           style={{ 
               position: 'absolute', 
               bottom: 0, 
               left: 0, 
               width: '100%', 
               background: 'var(--primary)', 
               color: 'white', 
               padding: '1.2rem',
               textAlign: 'center',
               fontSize: '0.75rem',
               fontWeight: 800,
               letterSpacing: '2px'
           }}
        >
            HIZLI İNCELE
        </motion.div>
      </div>

      {/* Info - Minimalist luxury style */}
      <div style={{ paddingTop: '1.5rem', textAlign: 'left' }}>
        <p style={{ fontSize: '0.65rem', color: 'var(--accent)', fontWeight: 800, letterSpacing: '2px', marginBottom: '0.5rem', textTransform: 'uppercase' }}>{product.category}</p>
        <h3 style={{ fontSize: '1.1rem', marginBottom: '0.8rem', color: 'var(--primary)', fontFamily: 'Outfit', fontWeight: 500, letterSpacing: '-0.01em' }}>{product.name}</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--primary)' }}>₺{product.price.toLocaleString()}</span>
          {product.oldPrice && (
            <span style={{ color: '#ccc', textDecoration: 'line-through', fontSize: '0.9rem' }}>₺{product.oldPrice.toLocaleString()}</span>
          )}
        </div>
      </div>

      <style>{`
        .icon-circle {
          width: 45px;
          height: 45px;
          border-radius: 50%;
          background: white;
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 10px 20px rgba(0,0,0,0.05);
          transition: all 0.3s;
        }
        .icon-circle:hover {
          background: var(--primary);
          color: white;
        }
      `}</style>
    </motion.div>
  );
};

export default ProductCard;
