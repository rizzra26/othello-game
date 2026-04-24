# Othello – React + Tailwind CSS

Game board Othello (Reversi) dibangun dengan React 18 + Vite + Tailwind CSS v3.

## Cara Menjalankan

### 1. Install dependencies

```bash
npm install
```

### 2. Jalankan development server

```bash
npm run dev
```

Buka browser di `http://localhost:5173`

### 3. Build untuk production

```bash
npm run build
```

---

## Struktur Project

```
src/
├── components/
│   ├── Board.jsx         # Papan 8x8 dengan label
│   ├── Cell.jsx          # Satu kotak papan
│   ├── Controls.jsx      # Tombol aksi (new game, hint, pass)
│   ├── Disc.jsx          # Bidak hitam/putih dengan animasi
│   ├── MoveHistory.jsx   # Riwayat langkah
│   ├── ScoreBar.jsx      # Skor kedua pemain
│   └── StatusBar.jsx     # Indikator giliran & status
├── hooks/
│   └── useOthello.js     # Seluruh state & logika permainan
├── utils/
│   └── gameLogic.js      # Algoritma Othello (flips, valid moves, dll)
├── App.jsx
├── index.css
└── main.jsx
```

## Fitur

- Papan 8×8 penuh dengan label kolom (a–h) dan baris (1–8)
- Highlight kotak valid (hint bisa toggle)
- Animasi flip bidak saat dibalik
- Highlight kotak terakhir dimainkan
- Deteksi giliran pass otomatis
- Deteksi akhir permainan & pemenang
- Riwayat langkah scrollable
- Skor real-time

## Aturan Othello

- Hitam selalu jalan pertama
- Tempatkan bidak sehingga mengapit satu atau lebih bidak lawan
- Semua bidak lawan yang terjepit berubah menjadi warnamu
- Jika tidak ada langkah valid, giliran dilewati (pass)
- Permainan selesai saat papan penuh atau kedua pemain tidak punya langkah
- Pemain dengan bidak terbanyak menang
