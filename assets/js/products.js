// Isi image dengan path relatif dari folder proyek, misalnya "assets/images/mini snack hampers.jpg".
export const products = [
  {
    name: "Sweet Pack",
    price: 7,
    category: "mini",
    caption: "Paket manis untuk hadiah kecil di hari spesial.",
    description: "Permen, cokelat, cracker, dan marshmallow.",
    color: "#E8B49A",
    ribbonColor: "#B87D56",
    images: ["assets/images/mini snack hampers 1.jpg"]
  },
  {
    name: "Gummy Pack",
    price: 5,
    category: "mini",
    caption: "Camilan kenyal dan cokelat dalam satu paket.",
    description: "Permen, mozzarella stick, dan Timtam.",
    color: "#D9C4A3",
    ribbonColor: "#B87D56",
    images: ["assets/images/mini snack hampers 2.jpg"]
  },
  {
    name: "Smile Pack",
    price: 8,
    category: "mini",
    caption: "Paket camilan ceria dengan gantungan kunci gratis.",
    description: "Cracker, snack bar, camilan pilihan, cokelat, dan gantungan kunci.",
    color: "#C89B64",
    ribbonColor: "#E8B49A",
    badge: "Favorit · gantungan kunci gratis",
    images: ["assets/images/mini snack hampers 4.jpg"]
  },
  {
    name: "Hungry Pack",
    price: 8,
    category: "mini",
    caption: "Pilihan praktis untuk teman ngemil kapan saja.",
    description: "Keripik, roti kecil, dan permen.",
    color: "#B87D56",
    ribbonColor: "#F3ECE1",
    images: ["assets/images/mini snack hampers 3.jpg"]
  },
  {
    name: "Milky Pack",
    price: 8,
    category: "mini",
    caption: "Kombinasi susu dan camilan untuk kejutan sederhana.",
    description: "Susu, cokelat, snack bar, dan permen.",
    color: "#EAD9C3",
    ribbonColor: "#B87D56",
    images: ["assets/images/mini snack hampers.jpg"]
  },
  {
    name: "Stationery Pack",
    price: 10,
    category: "charity",
    caption: "Paket alat tulis dan camilan untuk kegiatan berbagi.",
    description: "Isi alat tulis dan camilan dapat disesuaikan.",
    color: "#E8B49A",
    ribbonColor: "#8f5b3b",
    images: ["assets/images/budget charity friendly 1.jpg"]
  },
  {
    name: "Snack Pack",
    price: 7,
    category: "charity",
    caption: "Paket berbagi yang sederhana dan mudah disesuaikan.",
    description: "Pilihan camilan menyesuaikan permintaan.",
    color: "#D9C4A3",
    ribbonColor: "#E8B49A",
    images: ["assets/images/budget charity friendly.jpg"]
  },
  {
    name: "Custom Pack",
    price: 5,
    category: "custom",
    caption: "Racik isi dan tampilannya sesuai tema serta anggaran.",
    description: "Pilih camilan, warna pita, stiker, dan kartu ucapan.",
    color: "#C89B64",
    ribbonColor: "#E8B49A",
    badge: "Bisa custom",
    images: [
      "assets/images/custom pack.jpg",
      "assets/images/custom pack 1.jpg"
    ]
  }
];

export const categories = [
  ["all", "Semua Paket"],
  ["mini", "Mini Snack Hampers"],
  ["charity", "Paket Berbagi"],
  ["custom", "Paket Custom"]
];
