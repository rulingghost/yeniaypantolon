import React, { createContext, useContext, useState, useEffect } from 'react';

const ProductContext = createContext();

export const useProducts = () => useContext(ProductContext);

const initialProducts = [
  { 
    id: 1, 
    name: 'Premium İtalyan Kesim Kumaş Pantolon', 
    category: 'Kumaş Pantolon', 
    sku: 'KMS-101',
    price: 1250, 
    oldPrice: 1500, 
    discount: 15, 
    description: 'Özel dokuma İtalyan kumaşından üretilen bu pantolon, klasik şıklığı modern kesimle birleştirir. Leke tutmayan ve nefes alan yapısı ile gün boyu konfor sağlar.',
    colors: ['Lacivert', 'Siyah', 'Antrasit'],
    sizes: ['46', '48', '50', '52', '54', '56'],
    fitting: 'Slim Fit',
    fabric: 'Pamuk Karışımlı İtalyan Kumaş',
    fabricDetail: '%97 Pamuk, %3 Elastane',
    washingGuide: ['30 Derecede Yıkayınız', 'Ağartıcı Kullanmayınız', 'Düşük Isıda Ütüleyiniz'],
    stock: { '46': 10, '48': 15, '50': 20, '52': 5, '54': 8, '56': 3 },
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 2, 
    name: 'Slim Fit Likralı Kot Pantolon', 
    category: 'Kot Pantolon', 
    sku: 'KOT-202',
    price: 890, 
    description: 'Yüksek kaliteli denim kumaş ve esnek likra karışımı. Modern slim fit kesimiyle vücuda tam oturur ve hareket özgürlüğü sunar.',
    colors: ['Mavi', 'Koyu Mavi', 'Siyah'],
    sizes: ['30/32', '32/32', '34/32', '36/32'],
    fitting: 'Slim Fit',
    fabric: 'Yüksek Kalite Denim',
    fabricDetail: '%98 Pamuk, %2 Likra',
    washingGuide: ['Ters Çevirip Yıkayınız', '30 Derece Uygundur', 'Tamburlu Kurutma Yapmayınız'],
    stock: { '30/32': 25, '32/32': 30, '34/32': 15, '36/32': 10 },
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=800' 
  }
];

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('yeniay_products');
    return saved ? JSON.parse(saved) : initialProducts;
  });

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('yeniay_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('yeniay_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    localStorage.setItem('yeniay_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('yeniay_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('yeniay_orders', JSON.stringify(orders));
  }, [orders]);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  const addProduct = (product) => {
    setProducts([...products, { 
      ...product, 
      id: Date.now(),
      fitting: product.fitting || 'Regular Fit',
      fabric: product.fabric || 'Pamuklu',
      fabricDetail: product.fabricDetail || '%100 Pamuk',
      washingGuide: product.washingGuide || ['Hassas Yıkama'],
      stock: product.stock || {}
    }]);
    addToast('Ürün koleksiyona başarıyla eklendi.');
  };

  const updateProduct = (updatedProduct) => {
    setProducts(products.map(p => p.id === updatedProduct.id ? updatedProduct : p));
    addToast('Ürün detayları güncellendi.');
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
    addToast('Ürün sistemden tamamen kaldırıldı.', 'error');
  };

  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id && i.size === item.size && i.color === item.color);
      if (existing) {
        return prev.map(i => i === existing ? { ...i, quantity: i.quantity + item.quantity } : i);
      }
      return [...prev, item];
    });
    addToast(`${item.name} sepete eklendi.`);
  };

  const removeFromCart = (index) => {
    setCart(prev => prev.filter((_, i) => i !== index));
    addToast('Ürün sepetten çıkarıldı.');
  };

  const updateCartQuantity = (index, delta) => {
    setCart(prev => prev.map((item, i) => {
      if (i === index) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const completeOrder = (customerInfo) => {
    const newOrder = {
      id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toISOString(),
      items: cart,
      total: cart.reduce((acc, item) => acc + (item.price * item.quantity), 0),
      customer: customerInfo,
      status: 'Beklemede'
    };
    setOrders([newOrder, ...orders]);
    setCart([]);
    addToast('Siparişiniz başarıyla alındı.');
    return newOrder;
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    addToast(`Sipariş durumu güncellendi: ${newStatus}`);
  };

  return (
    <ProductContext.Provider value={{ 
      products, 
      addProduct, 
      updateProduct,
      deleteProduct, 
      cart, 
      addToCart, 
      removeFromCart,
      updateCartQuantity,
      orders,
      completeOrder,
      updateOrderStatus,
      toasts,
      addToast,
      initialProducts
    }}>
      {children}
    </ProductContext.Provider>
  );
};
