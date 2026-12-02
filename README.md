# luscious.pack

Situs katalog statis untuk katalog hampers dan permintaan pesanan luscious.pack.

## Menjalankan secara lokal

Buka `index.html` melalui server web lokal. Server diperlukan karena JavaScript menggunakan ES modules. Jika menggunakan XAMPP, letakkan folder ini di `htdocs` lalu buka `http://localhost/luscious-pack/`.

## Struktur proyek

```text
luscious-pack/
├── index.html
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── images/       # Gambar produk dan konten visual
│   ├── icons/        # Ikon dan favicon
│   └── js/
│       ├── main.js   # Interaksi dan rendering katalog
│       └── products.js
├── docs/             # Dokumentasi pengembangan
└── tests/            # Pengujian
```

Konten halaman, data produk, dan stylesheet dipisah agar perubahan berikutnya dapat dikerjakan tanpa menumpuk semuanya dalam satu file HTML. Data katalog saat ini berada di `assets/js/products.js`.
