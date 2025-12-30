import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send, CheckCircle2, Globe, Clock } from 'lucide-react';

const ContactPage = () => {
    const [status, setStatus] = useState('idle');

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('loading');
        setTimeout(() => setStatus('success'), 1500);
    };

    return (
        <div style={{ background: 'white', minHeight: '100vh', paddingTop: '10rem' }}>
            <div className="container">
                <header style={{ marginBottom: '8rem', textAlign: 'center' }}>
                    <motion.span 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        style={{ color: 'var(--accent)', fontWeight: 800, letterSpacing: '8px', fontSize: '0.8rem', textTransform: 'uppercase' }}
                    >
                        BİZE ULAŞIN
                    </motion.span>
                    <h1 style={{ fontSize: '5rem', marginTop: '2rem' }}>Sizinle <br />Bağlantıdayız.</h1>
                </header>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '8rem', marginBottom: '10rem' }}>
                    {/* Contact details */}
                    <div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
                            <div style={{ display: 'flex', gap: '2rem' }}>
                                <div style={{ background: '#f8fafc', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)' }}>
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h4 style={{ fontSize: '1.2rem', marginBottom: '0.8rem' }}>Showroom & Ofis</h4>
                                    <p style={{ color: '#666', lineHeight: 1.8 }}>Giyimkent 14. Sokak, No: 82 <br />Esenler, İstanbul, Türkiye</p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '2rem' }}>
                                <div style={{ background: '#f8fafc', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)' }}>
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h4 style={{ fontSize: '1.2rem', marginBottom: '0.8rem' }}>Müşteri Hizmetleri</h4>
                                    <p style={{ color: '#666', lineHeight: 1.8 }}>+90 (212) 000 00 00 <br />+90 (532) 000 00 00</p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '2rem' }}>
                                <div style={{ background: '#f8fafc', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)' }}>
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h4 style={{ fontSize: '1.2rem', marginBottom: '0.8rem' }}>Email</h4>
                                    <p style={{ color: '#666', lineHeight: 1.8 }}>info@yeniaygiyim.com <br />sales@yeniaygiyim.com</p>
                                </div>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div style={{ marginTop: '6rem', borderTop: '1px solid #f0f0f0', paddingTop: '4rem' }}>
                            <p style={{ fontSize: '0.7rem', letterSpacing: '3px', fontWeight: 800, color: '#999', marginBottom: '2rem' }}>SOSYAL MEDYA</p>
                            <div style={{ display: 'flex', gap: '3rem' }}>
                                <span className="contact-social">INSTAGRAM</span>
                                <span className="contact-social">LINKEDIN</span>
                                <span className="contact-social">YOUTUBE</span>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div style={{ background: '#050505', color: 'white', padding: '5rem', position: 'relative' }}>
                        {status === 'success' ? (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                                <CheckCircle2 size={64} color="var(--accent)" style={{ marginBottom: '2rem' }} />
                                <h3 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Mesajınız <br /> İletildi.</h3>
                                <p style={{ opacity: 0.6 }}>Ekibimiz en kısa sürede sizinle iletişime geçecek.</p>
                                <button onClick={() => setStatus('idle')} className="btn-primary" style={{ marginTop: '3rem', background: 'var(--accent)', borderRadius: '0' }}>YENİ MESAJ</button>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
                                <div className="input-group">
                                    <label className="contact-label">İSİM SOYİSİM</label>
                                    <input required className="contact-input" placeholder="Adınız Soyadınız" />
                                </div>
                                <div className="input-group">
                                    <label className="contact-label">EMAIL</label>
                                    <input required type="email" className="contact-input" placeholder="E-posta adresiniz" />
                                </div>
                                <div className="input-group">
                                    <label className="contact-label">SİZE NASIL YARDIMCI OLABİLİRİZ?</label>
                                    <textarea rows="4" className="contact-input" placeholder="Mesajınız..."></textarea>
                                </div>
                                <button type="submit" className="btn-primary" style={{ background: 'var(--accent)', color: 'white', border: 'none', borderRadius: '0', padding: '2rem' }}>
                                    {status === 'loading' ? 'İLETİLİYOR...' : 'MESAJI GÖNDER'}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>

            <style>{`
                .contact-social { font-weight: 800; font-size: 0.8rem; letter-spacing: 2px; cursor: pointer; transition: 0.3s; color: #666; }
                .contact-social:hover { color: var(--accent); }
                .contact-label { display: block; font-size: 0.7rem; letter-spacing: 2px; font-weight: 800; color: #555; margin-bottom: 1rem; }
                .contact-input { width: 100%; background: none; border: none; border-bottom: 1px solid #333; padding: 1rem 0; color: white; outline: none; transition: 0.3s; font-size: 1rem; }
                .contact-input:focus { border-color: var(--accent); }
                .input-group:focus-within .contact-label { color: var(--accent); }
            `}</style>
        </div>
    );
};

export default ContactPage;
