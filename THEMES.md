# 100 Film Styles - Lemo-Opuscar

Panduan pemilihan gaya visual untuk projek `claude-video-studio`.

## 🎨 Top 7 Gaya Utama (Pilihan untuk Setiap Scene)

### 1. Watercolor (watercolor)
- **Visual:** Gambar jurnal yang mengalir - goresan kuas yang transparan di atas kertas hangat
- **Ciri-ciri:** Tidak ada garisan vektor, warna pelapisan yang transparan, nota tangan
- **Use Case:** Scene pembukaan (0-3s), transisi halus

### 2. Whiteboard Explainer (whiteboard)
- **Visual:** Penjelasan yang ditulis secara langsung pada papan putih
- **Ciri-ciri:** Tulisan stroke-by-stroke, marker float, camera travels across board
- **Use Case:** Penjelasan skill cards (3-20s)

### 3. Silent Film (silent-film)
- **Visual:** Filem 1920an dengan efek engraving - gambar bergaris, silver wash
- **Ciri-ciri:** No voice, intertitle cards, piano live
- **Use Case:** CTA scene akhir (20-30s)

### 4. Kino-Montage (kino-montage)
- **Visual:** Montase konstruktivis - potongan cepat menghubungkan idea
- **Ciri-ciri:** Struktur linear, motion terarah
- **Use Case:** Ringkasan timeline

### 5. Neon Tubes (neon-tubes)
- **Visual:** Neon dan hologram - garis-garis berkilau
- **Ciri-ciri:** Warna berkilau, interfacera futuristik
- **Use Case:** Modern/techy vibe

### 6. Low-poly Isometric Island (lowpoly-island)
- **Visual:** Rekabentukan berstruktur geometri
- **Ciri-ciri:** Segi-segi bergabung, 3D isometric
- **Use Case:** Gaya geometri bersih

### 7. Cyberpunk (hologram-hud)
- **Visual:** UI futuristik dengan hologram
- **Ciri-ciri:** HUD elements, data visualization
- **Use Case:** Teknologi futuristik

## 📋 Cara Apply Theme Di HyperFrames Studio

1. Buka `http://localhost:3002/#project/claude-video-studio`
2. Klik element `<div id="root">` di canvas
3. Di panel Properties, cari `data-theme` dropdown
4. Pilih gaya yang diingini
5. Klik Preview untuk lihat hasilnya

## 🔄 Apply Theme Secara Programatik

Edit `index.html` untuk set theme pada stage tertentu:

```html
<!-- Stage 1: Hook -->
<div id="root" data-composition-id="hook" data-theme="watercolor"></div>

<!-- Stage 2: Main -->
<div id="root" data-composition-id="main" data-theme="whiteboard"></div>
```

## 📊 Theme Categories (Semua 99 gaya)

Lihat `/c/Users/rosma/lemo-opuscar/styles/README.md` untuk senarai lengkap 99 gaya.