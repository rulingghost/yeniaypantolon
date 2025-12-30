/**
 * DATABASE & STORAGE SERVICE
 * 
 * Bu dosya, projenizi gerçek bir veri tabanına bağlamak için bir köprü görevi görür.
 * Şu an LocalStorage ve Base64 kullanmaktadır (Vercel'e hızlı yayım için).
 * 
 * Gerçek bir üretim ortamında (Production):
 * 1. Resimler için: Vercel Blob veya Cloudinary
 * 2. Veriler için: Supabase, Firebase veya Vercel Postgres kullanabilirsiniz.
 */

// Resim Yükleme Servisi (Base64'e dönüştürür)
export const uploadImage = async (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };
  
  // Siparişleri Veritabanına Kaydetme (Placeholder)
  export const saveOrderToDB = async (order) => {
    // Burada API çağrısı yapılabilir (fetch/axios)
    console.log("Sipariş Veritabanına Yazılıyor...", order);
    return true;
  };
  
  // Ürün Stok Güncelleme (Placeholder)
  export const updateStockInDB = async (productId, newStock) => {
    console.log(`Ürün ${productId} için stok güncellendi:`, newStock);
    return true;
  };
