# Odoo Dev Mode Toggle

Sebuah extension Microsoft Edge yang memudahkan untuk menghidupkan/mematikan mode developer Odoo dengan sekali klik.

## 📋 Fitur Utama

- ✅ **Toggle Mudah**: Aktifkan/nonaktifkan mode debug Odoo dengan satu klik
- ✅ **Otomatis Deteksi**: Mendeteksi status debug mode saat ini
- ✅ **UI Sederhana**: Interface yang clean dan user-friendly
- ✅ **Kompatibel**: Bekerja dengan Odoo versi 11 ke atas
- ✅ **Cepat**: Tidak ada loading time yang signifikan

## 🚀 Cara Instalasi

### Manual (Development)
1. Clone atau download repository ini
2. Buka `edge://extensions/`
3. Aktifkan "Developer mode" (toggle di pojok kanan atas)
4. Klik "Load unpacked"
5. Pilih folder extension ini
6. Extension siap digunakan!

### Dari Microsoft Store
- Ikuti link publikasi (coming soon)

## 📖 Cara Menggunakan

1. Buka website Odoo Anda
2. Klik icon extension di toolbar Edge
3. Geser toggle switch untuk aktif/nonaktif mode developer
4. Halaman akan refresh otomatis dengan parameter debug ditambahkan/dihapus

### Apa itu Mode Developer?

Mode developer Odoo menampilkan tools dan fitur tambahan untuk pengembangan:
- Akses ke menu debugging
- Lihat XML IDs
- Edit views dan menus
- Akses developer console
- Dan fitur lainnya

## 📁 Struktur File

```
├── manifest.json       # Konfigurasi extension
├── popup.html         # UI extension popup
├── popup.js           # Logic popup
├── inject.js          # Script yang dijalankan di halaman
├── icons/             # Icon files (16x16, 32x32, 48x48, 128x128)
├── README.md          # Dokumentasi ini
├── LICENSE            # MIT License
└── popup.html.css     # Styling (optional, bisa di inline di HTML)
```

## 🔧 Cara Kerja

1. **popup.js** mendeteksi apakah parameter `?debug` ada di URL
2. Ketika toggle diubah, **inject.js** dijalankan di page context
3. Script menambahkan atau menghapus parameter `?debug=1` dari URL
4. Page refresh dengan parameter debug yang baru

## 🐛 Troubleshooting

### Extension tidak muncul
- Pastikan extension sudah ter-load di `edge://extensions/`
- Refresh halaman browser
- Pastikan Anda menggunakan Microsoft Edge (bukan Chrome)

### Toggle tidak bekerja
- Pastikan Anda berada di halaman Odoo yang valid
- Cek bahwa browser memberikan permissions untuk activeTab dan scripting
- Refresh halaman dan coba lagi

### Icon tidak tampil
- Pastikan folder `icons/` berisi file PNG dengan ukuran: 16x16, 32x32, 48x48, 128x128

## 📝 Perubahan URL

Extension menambahkan parameter `?debug=1` atau `?debug` ke URL Odoo Anda:

**Sebelum:**
```
https://odoo.example.com/web
```

**Sesudah (mode developer ON):**
```
https://odoo.example.com/web?debug=1
```

**Sesudah (mode developer OFF):**
```
https://odoo.example.com/web
```

## 💡 Tips

- Gunakan keyboard shortcut Alt+Shift+O (jika dikonfigurasi) untuk akses cepat
- Simpan link Odoo dengan debug mode ON untuk akses mudah di masa depan
- Mode developer tidak mempengaruhi user lain - hanya untuk browser Anda

## 🔐 Privasi & Keamanan

- Extension tidak mengumpulkan data user
- Tidak ada tracking atau analytics
- Semua proses terjadi lokal di browser Anda
- Source code terbuka untuk review keamanan

## 📄 Lisensi

MIT License - lihat file [LICENSE](LICENSE) untuk detail

## 🤝 Kontribusi

Kontribusi dan issue reports welcome! Silakan buat issue atau pull request.

## ⚠️ Disclaimer

Extension ini tidak resmi dari Odoo. Gunakan sesuai dengan kebijakan organisasi Anda.

---

**Versi**: 1.0.0  
**Kompatibilitas**: Odoo 11+ | Microsoft Edge 90+  
**Last Updated**: May 2024
