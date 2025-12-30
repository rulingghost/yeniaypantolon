import React, { useState, useRef } from 'react';
import { useProducts } from '../context/ProductContext';
import { uploadImage } from '../services/db';
import { 
  Users, Package, ShoppingBag, LayoutDashboard, 
  BarChart3, Plus, X, Trash2, Edit, ExternalLink, 
  Clock, Eye, Settings, Upload, Save, FileText, CheckCircle2, Truck
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AdminPanel = () => {
  const { products, addProduct, updateProduct, deleteProduct, orders, updateOrderStatus } = useProducts();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  
  // Discount Calculation State
  const [discountRate, setDiscountRate] = useState(0);

  // Detailed Form State
  const [formData, setFormData] = useState({
    id: null,
    name: '',
    category: 'Kumaş Pantolon',
    sku: '',
    price: '',
    oldPrice: '',
    description: '',
    colors: ['Siyah', 'Lacivert'],
    sizes: ['46', '48', '50', '52', '54'],
    fitting: 'Regular Fit',
    fabric: 'Pamuklu',
    fabricDetail: '%100 Pamuk',
    washingGuide: ['30 Derecede Yıkayınız'],
    image: '',
    stock: {}
  });

  const resetForm = () => {
    setFormData({
      id: null,
      name: '',
      category: 'Kumaş Pantolon',
      sku: '',
      price: '',
      oldPrice: '',
      description: '',
      colors: ['Siyah', 'Lacivert'],
      sizes: ['46', '48', '50', '52', '54'],
      fitting: 'Regular Fit',
      fabric: 'Pamuklu',
      fabricDetail: '%100 Pamuk',
      washingGuide: ['30 Derecede Yıkayınız'],
      image: '',
      stock: {}
    });
    setDiscountRate(0);
    setIsEditing(false);
  };

  const handleEdit = (product) => {
    setFormData(product);
    if (product.oldPrice && product.price) {
        const rate = Math.round((1 - product.price / product.oldPrice) * 100);
        setDiscountRate(rate);
    }
    setIsEditing(true);
    setShowModal(true);
  };

  const handleApplyDiscount = () => {
      const currentPrice = parseFloat(formData.price) || 0;
      const oldPrice = parseFloat(formData.oldPrice) || currentPrice;
      
      if (oldPrice > 0 && discountRate > 0) {
          const newPrice = Math.round(oldPrice * (1 - discountRate / 100));
          setFormData({
              ...formData,
              oldPrice: oldPrice,
              price: newPrice
          });
      }
  };

  const handleStatusUpdate = (orderId, currentStatus) => {
      const statuses = ['Beklemede', 'Hazırlanıyor', 'Kargolandı', 'Teslim Edildi'];
      const currentIndex = statuses.indexOf(currentStatus);
      const nextStatus = statuses[(currentIndex + 1) % statuses.length];
      updateOrderStatus(orderId, nextStatus);
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploading(true);
      try {
        const base64 = await uploadImage(file);
        setFormData({ ...formData, image: base64 });
      } catch (err) {
        console.error("Yükleme hatası:", err);
      } finally {
        setUploading(false);
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      ...formData,
      price: parseFloat(formData.price),
      oldPrice: formData.oldPrice ? parseFloat(formData.oldPrice) : null,
      discount: formData.oldPrice ? Math.round((1 - formData.price / formData.oldPrice) * 100) : null
    };

    if (isEditing) {
      updateProduct(data);
    } else {
      addProduct(data);
    }
    setShowModal(false);
    resetForm();
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fafc' }}>
      {/* Sidebar */}
      <aside style={{ 
        width: '280px', background: 'var(--primary)', color: 'white', 
        padding: '2.5rem 1.5rem', display: 'flex', flexDirection: 'column', 
        gap: '2.5rem', position: 'sticky', top: 0, height: '100vh', boxShadow: '4px 0 20px rgba(0,0,0,0.1)' 
      }}>
        <div style={{ padding: '0 0.5rem' }}>
          <h2 style={{ fontSize: '1.8rem', color: 'var(--accent)', fontFamily: 'Playfair Display' }}>YENIAY</h2>
          <p style={{ fontSize: '0.65rem', opacity: 0.5, letterSpacing: '2px', fontWeight: 600 }}>PROFESYONEL MAĞAZA</p>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          {[
            { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
            { id: 'products', label: 'Ürün Kataloğu', icon: <Package size={20} /> },
            { id: 'orders', label: 'Siparişler', icon: <ShoppingBag size={20} /> },
            { id: 'wholesale', label: 'Toptan Talepler', icon: <FileText size={20} /> },
          ].map((item) => (
            <button 
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              style={{ 
                display: 'flex', alignItems: 'center', gap: '1.2rem', padding: '1.2rem', 
                borderRadius: '12px', background: activeTab === item.id ? 'rgba(255,255,255,0.1)' : 'transparent',
                color: activeTab === item.id ? 'var(--accent)' : 'white', width: '100%', textAlign: 'left'
              }}
              className="admin-nav-btn"
            >
              {item.icon}
              <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: '3rem' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem' }}>
          <div>
            <h1 style={{ fontSize: '2.4rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>
              {activeTab === 'dashboard' ? 'Mağaza Özeti' : (activeTab === 'products' ? 'Ürün Koleksiyonu' : 'Sipariş Yönetimi')}
            </h1>
            <p style={{ color: '#64748b' }}>Tüm operasyonlar Vercel altyapısı ile optimize edilmiştir.</p>
          </div>
          {activeTab === 'products' && (
              <button onClick={() => { resetForm(); setShowModal(true); }} className="btn-primary">
                <Plus size={20} /> Yeni Ürün Ekle
              </button>
          )}
        </header>

        {activeTab === 'dashboard' && (
           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
              {[
                { label: 'Günlük Ciro', value: `₺${orders.length * 1250}`, icon: <BarChart3 />, color: '#c2a373' },
                { label: 'Aktif Sipariş', value: orders.length, icon: <ShoppingBag />, color: '#10b981' },
                { label: 'Toplam Stok', value: products.length * 120, icon: <Package />, color: '#6366f1' },
                { label: 'Müşteri Kaydı', value: '842', icon: <Users />, color: '#f43f5e' },
              ].map((stat, i) => (
                <div key={i} style={{ background: 'white', padding: '2rem', borderRadius: '20px', boxShadow: '0 4px 20px rgba(0,0,0,0.03)', border: '1px solid #f1f5f9' }}>
                  <div style={{ color: stat.color, marginBottom: '1.5rem', background: `${stat.color}15`, width: '50px', height: '50px', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {stat.icon}
                  </div>
                  <h3 style={{ fontSize: '1.8rem', fontWeight: 800 }}>{stat.value}</h3>
                  <p style={{ color: '#64748b', fontSize: '0.9rem', fontWeight: 500 }}>{stat.label}</p>
                </div>
              ))}
           </div>
        )}

        {/* Products Table with Inline Stock Info */}
        {activeTab === 'products' && (
           <div style={{ background: 'white', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.03)', border: '1px solid #f1f5f9' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ textAlign: 'left', background: '#f8fafc', borderBottom: '1px solid #f1f5f9', color: '#64748b', fontSize: '0.85rem' }}>
                  <th style={{ padding: '1.5rem' }}>Ürün / Görsel</th>
                  <th style={{ padding: '1.5rem' }}>SKU</th>
                  <th style={{ padding: '1.5rem' }}>Fiyat & İndirim</th>
                  <th style={{ padding: '1.5rem' }}>Stok</th>
                  <th style={{ padding: '1.5rem' }}>Aksiyon</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id} style={{ borderBottom: '1px solid #f8fafc' }}>
                    <td style={{ padding: '1.2rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                      <img src={p.image} alt="" style={{ width: '45px', height: '60px', objectFit: 'cover', borderRadius: '8px' }} />
                      <div>
                        <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>{p.name}</p>
                        <p style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{p.category}</p>
                      </div>
                    </td>
                    <td style={{ padding: '1.2rem', color: '#64748b', fontWeight: 500 }}>{p.sku}</td>
                    <td style={{ padding: '1.2rem' }}>
                       <div>
                           <span style={{ fontWeight: 700 }}>₺{p.price}</span>
                           {p.oldPrice && (
                               <div style={{ fontSize: '0.75rem', color: '#ef4444', textDecoration: 'line-through' }}>
                                   ₺{p.oldPrice}
                               </div>
                           )}
                           {p.discount && <span style={{ fontSize: '0.7rem', background: '#fef2f2', color: '#ef4444', padding: '2px 6px', borderRadius: '4px' }}>%{p.discount}</span>}
                       </div>
                    </td>
                    <td style={{ padding: '1.2rem', fontSize: '0.85rem', color: '#64748b' }}>
                        {Object.values(p.stock || {}).reduce((a,b)=>a+b, 0)} Adet
                    </td>
                    <td style={{ padding: '1.2rem' }}>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button onClick={() => handleEdit(p)} style={{ padding: '0.6rem', color: '#6366f1', background: '#eef2ff', borderRadius: '8px' }}><Edit size={18} /></button>
                        <button onClick={() => deleteProduct(p.id)} style={{ padding: '0.6rem', color: '#ef4444', background: '#fef2f2', borderRadius: '8px' }}><Trash2 size={18} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Orders List */}
        {activeTab === 'orders' && (
           <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
             {orders.map(order => (
               <div key={order.id} style={{ background: 'white', padding: '2rem', borderRadius: '20px', border: '1px solid #f1f5f9', display: 'grid', gridTemplateColumns: '1fr 2.5fr 1fr 1fr', alignItems: 'center', gap: '2rem' }}>
                  <div>
                    <h4 style={{ fontWeight: 800 }}>#{order.id}</h4>
                    <p style={{ fontSize: '0.8rem', color: '#64748b' }}>{new Date(order.date).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p style={{ fontWeight: 700 }}>{order.customer.firstName} {order.customer.lastName}</p>
                    <p style={{ fontSize: '0.85rem', color: '#64748b' }}>{order.customer.city} / {order.customer.phone}</p>
                  </div>
                  <div style={{ fontWeight: 800 }}>₺{order.total.toLocaleString()}</div>
                  <div style={{ textAlign: 'right' }}>
                    <button 
                        onClick={() => handleStatusUpdate(order.id, order.status)}
                        style={{ 
                            padding: '0.6rem 1.2rem', 
                            background: order.status === 'Teslim Edildi' ? '#ecfdf5' : '#fffbeb', 
                            color: order.status === 'Teslim Edildi' ? '#047857' : '#d97706', 
                            borderRadius: '30px', 
                            fontSize: '0.8rem', 
                            fontWeight: 700,
                            border: '1px solid rgba(0,0,0,0.05)',
                            display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0 0 0 auto'
                        }}
                    >
                        {order.status}
                        {order.status === 'Teslim Edildi' ? <CheckCircle2 size={14} /> : <Truck size={14} />}
                    </button>
                    <p style={{ fontSize: '0.65rem', marginTop: '0.5rem', color: '#94a3b8' }}>Durumu değiştirmek için tıklayın</p>
                  </div>
               </div>
             ))}
             {orders.length === 0 && <div style={{ textAlign: 'center', padding: '4rem', color: '#64748b' }}>Henüz sipariş bulunmuyor.</div>}
           </div>
        )}
      </main>

      {/* Advanced Modal with Discount Tool */}
      <AnimatePresence>
        {showModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: 'fixed', inset: 0, background: 'rgba(15, 23, 42, 0.95)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 4000, padding: '1rem' }}>
            <motion.div initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} style={{ background: 'white', width: '100%', maxWidth: '1000px', borderRadius: '24px', padding: '3.5rem', maxHeight: '95vh', overflowY: 'auto' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                <h2 style={{ fontSize: '2.5rem', fontFamily: 'Playfair Display' }}>{isEditing ? 'Ürün Düzenle' : 'Yeni Ürün Ekle'}</h2>
                <button onClick={() => setShowModal(false)} style={{ background: '#f1f5f9', padding: '1rem', borderRadius: '50%' }}><X size={24} /></button>
              </div>

              <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '1.5rem' }}>
                {/* Image Upload Area */}
                <div style={{ gridColumn: 'span 4', position: 'relative' }}>
                   <input type="file" ref={fileInputRef} onChange={handleFileChange} style={{ display: 'none' }} accept="image/*" />
                   <div 
                     onClick={() => fileInputRef.current.click()}
                     style={{ 
                       height: '100%', minHeight: '300px', border: '2px dashed #e2e8f0', borderRadius: '20px', 
                       display: 'flex', flexDirection: 'column', alignItems: 'center', 
                       justifyContent: 'center', cursor: 'pointer', transition: '0.3s',
                       background: formData.image ? `url(${formData.image}) center/cover` : '#f8fafc',
                       position: 'relative', overflow: 'hidden'
                     }}
                   >
                      {!formData.image && (
                        <>
                          <Upload size={40} color="var(--accent)" />
                          <p style={{ marginTop: '1rem', fontWeight: 600 }}>Fotoğraf Seç</p>
                        </>
                      )}
                      {formData.image && <div style={{ position: 'absolute', bottom: '1rem', right: '1rem', background: 'rgba(0,0,0,0.5)', color: 'white', padding: '0.5rem 1rem', borderRadius: '8px', fontSize: '0.8rem' }}>Değiştir</div>}
                   </div>
                </div>

                <div style={{ gridColumn: 'span 8', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    <div style={{ gridColumn: 'span 2' }}>
                      <label className="admin-label">Ürün Başlığı</label>
                      <input required className="admin-input" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                    </div>
                    <div>
                       <label className="admin-label">Ürün Kodu (SKU)</label>
                       <input required className="admin-input" value={formData.sku} onChange={e => setFormData({...formData, sku: e.target.value})} />
                    </div>
                    <div>
                        <label className="admin-label">Kategori</label>
                        <select className="admin-input" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                            <option>Kumaş Pantolon</option>
                            <option>Kot Pantolon</option>
                            <option>Kadife Pantolon</option>
                            <option>Chino</option>
                        </select>
                    </div>

                    {/* Pricing & Discount Tool */}
                    <div style={{ gridColumn: 'span 2', background: '#fffbeb', padding: '1.5rem', borderRadius: '16px', border: '1px solid #fcd34d' }}>
                        <h4 style={{ fontSize: '0.9rem', fontWeight: 800, marginBottom: '1rem', color: '#d97706', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Settings size={16} /> FİYATLANDIRMA VE İNDİRİM
                        </h4>
                        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1.5fr 1fr 0.5fr', gap: '1rem', alignItems: 'end' }}>
                            <div>
                                <label className="admin-label">Satış Fiyatı (₺)</label>
                                <input required type="number" className="admin-input" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} style={{ fontWeight: 800 }} />
                            </div>
                            <div>
                                <label className="admin-label">Liste Fiyatı (Opsiyonel)</label>
                                <input type="number" className="admin-input" value={formData.oldPrice} onChange={e => setFormData({...formData, oldPrice: e.target.value})} style={{ color: '#64748b' }} />
                            </div>
                            <div>
                                <label className="admin-label">İndirim %</label>
                                <input type="number" className="admin-input" value={discountRate} onChange={e => setDiscountRate(e.target.value)} placeholder="%" />
                            </div>
                            <button type="button" onClick={handleApplyDiscount} style={{ background: '#d97706', color: 'white', height: '52px', borderRadius: '12px', fontWeight: 700 }} title="Uygula">
                                OK
                            </button>
                        </div>
                        <p style={{ fontSize: '0.75rem', marginTop: '0.8rem', color: '#b45309' }}>İpucu: '% İndirim' yazıp OK derseniz, Satış Fiyatı otomatik hesaplanır.</p>
                    </div>

                    <div>
                       <label className="admin-label">Kesim / Kalıp</label>
                       <input className="admin-input" placeholder="Örn: Slim Fit" value={formData.fitting} onChange={e => setFormData({...formData, fitting: e.target.value})} />
                    </div>
                </div>

                <div style={{ gridColumn: 'span 4' }}>
                   <label className="admin-label">Kumaş Türü</label>
                   <input className="admin-input" placeholder="Örn: Pamuk/Likra" value={formData.fabric} onChange={e => setFormData({...formData, fabric: e.target.value})} />
                </div>
                <div style={{ gridColumn: 'span 4' }}>
                   <label className="admin-label">Kumaş Karışımı</label>
                   <input className="admin-input" placeholder="Örn: %98 Pamuk, %2 Elastan" value={formData.fabricDetail} onChange={e => setFormData({...formData, fabricDetail: e.target.value})} />
                </div>
                 <div style={{ gridColumn: 'span 4' }}>
                   <label className="admin-label">Yıkama Talimatı</label>
                   <input className="admin-input" placeholder="Örn: 30 Derece" value={formData.washingGuide[0]} onChange={e => setFormData({...formData, washingGuide: [e.target.value]})} />
                </div>

                <div style={{ gridColumn: 'span 12' }}>
                   <label className="admin-label">Detaylı Açıklama</label>
                   <textarea rows="3" className="admin-input" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
                </div>

                <button type="submit" className="btn-primary" style={{ gridColumn: 'span 12', padding: '1.5rem', marginTop: '1rem' }}>
                  <Save size={20} /> DEĞİŞİKLİKLERİ KAYDET
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .admin-label { display: block; font-size: 0.85rem; font-weight: 700; margin-bottom: 0.6rem; color: var(--primary); opacity: 0.8; }
        .admin-input { width: 100%; padding: 1.1rem; border-radius: 12px; border: 1px solid #e2e8f0; outline: none; transition: all 0.3s; font-family: 'Outfit'; }
        .admin-input:focus { border-color: var(--accent); box-shadow: 0 0 0 4px rgba(194,163,115,0.1); }
      `}</style>
    </div>
  );
};

export default AdminPanel;
