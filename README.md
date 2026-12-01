# QuickSOS — Landing Page & Interactive Prototype

QuickSOS adalah konsep aplikasi keselamatan darurat (*personal safety application*) yang dirancang untuk membantu pengguna meminta bantuan dengan lebih cepat ketika berada dalam situasi darurat.

Repository ini berisi landing page QuickSOS, halaman prototype interaktif, serta aset visual untuk memperkenalkan fitur dan alur penggunaan aplikasi.

## ✨ Fitur Utama

- **Volume Button SOS Trigger** — Konsep aktivasi SOS melalui tombol volume selama 3 detik.
- **Automatic Schedule** — Pengaturan jadwal aktif dan nonaktif sistem SOS.
- **Notification Control** — Kontrol cepat melalui notifikasi.
- **Emergency Contact** — Pengelolaan kontak darurat.
- **Emergency Assistance** — Konsep bantuan melalui panggilan seluler dan WhatsApp.
- **Firebase Synchronization** — Konsep sinkronisasi data pengguna melalui Firebase.
- **Dark & Light Mode** — Dukungan tampilan gelap dan terang.
- **Interactive Prototype** — Halaman simulasi prototype yang terhubung dengan Figma.
- **Application Preview** — Tampilan screenshot aplikasi dalam bentuk slideshow.

## 🖥️ Teknologi yang Digunakan

| Teknologi | Penggunaan |
|---|---|
| HTML5 | Struktur halaman website |
| CSS3 | Styling, layout, dan responsive design |
| JavaScript | Interaksi dan animasi website |
| Lucide Icons | Ikon antarmuka |
| Google Fonts | Tipografi Plus Jakarta Sans |
| Figma | Interactive application prototype |

## 📂 Struktur Repository

```text
quick-sos/
├── assets/
│   ├── gambar/
│   │   ├── logo_quicksos.png
│   │   ├── ss1.png
│   │   ├── ss2.png
│   │   ├── ss3.png
│   │   └── ss4.png
│   └── hero/
│       └── hero-demo.mp4
├── index.html
├── demo.html
├── style.css
├── script.js
└── README.md
```

## 🚀 Cara Menjalankan Project

Project ini merupakan website statis sehingga tidak memerlukan instalasi framework atau backend untuk menjalankan landing page.

1. Clone repository:

   ```bash
   git clone https://github.com/ichwanfauzi/quick-sos.git
   ```

2. Masuk ke folder project:

   ```bash
   cd quick-sos
   ```

3. Buka folder menggunakan Visual Studio Code:

   ```bash
   code .
   ```

4. Jalankan file `index.html` menggunakan browser atau ekstensi Live Server di VS Code.

## ⚙️ Konfigurasi Google Form

Untuk menghubungkan tombol formulir validasi dengan Google Forms:

1. Buka file `script.js`.
2. Cari konfigurasi berikut:

   ```javascript
   const GOOGLE_FORM_URL = "https://forms.gle/GANTI_DENGAN_LINK_GFORM_KAMU";
   ```

3. Ganti URL tersebut dengan link Google Form yang digunakan.
4. Simpan perubahan dan refresh website.

## 🎨 Prototype Figma

Prototype QuickSOS dapat dicoba melalui halaman demo pada website.

- **Halaman Landing Page:** `index.html`
- **Halaman Prototype:** `demo.html`
- **Prototype Design:** [QuickSOS — Figma](https://www.figma.com/proto/CtmP5HqtQcW1PBFt7Yitbk/QuickSOS?node-id=2007-9&p=f&viewport=682%2C471%2C0.42&t=tl2oaghYp2iPfYRH-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=2007%3A9&page-id=0%3A1)

## 📱 Responsive Design

Website dirancang agar dapat diakses melalui berbagai ukuran layar, termasuk:

- Desktop
- Tablet
- Smartphone

## ⚠️ Catatan

Repository ini berisi landing page dan prototype untuk memperkenalkan serta memvalidasi konsep QuickSOS.

Fitur yang dijelaskan pada website merupakan konsep aplikasi. Landing page dan prototype interaktif tidak dengan sendirinya menjalankan fungsi pengiriman SOS, panggilan darurat, atau berbagi lokasi secara nyata.

## 👥 Project

**QuickSOS — Your Emergency Assistance**

Dikembangkan sebagai bagian dari project Technopreneurship untuk memperkenalkan konsep aplikasi keselamatan darurat dan melakukan validasi terhadap kebutuhan calon pengguna.

---

© 2026 QuickSOS Team. All Rights Reserved.
