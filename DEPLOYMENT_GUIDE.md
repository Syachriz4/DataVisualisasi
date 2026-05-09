📊 Visualisasi Data Daya Tampung PTN Indonesia
===============================================

## 🚀 QUICK START

### Metode 1: Browser Langsung
```bash
cd visualization
python -m http.server 8080
```
Buka: http://localhost:8080

### Metode 2: Menggunakan VS Code Extension
1. Install: "Live Server" extension
2. Right-click index.html → "Open with Live Server"

### Metode 3: Python SimpleHTTPServer
```bash
cd visualization
python3 -m http.server 8080
```

---

## 📈 4 Visualisasi Utama

### 1. **Treemap Hierarki** (View Fusion)
- **Tujuan**: Melihat struktur hierarki PTN → Prodi dengan daya tampung
- **Interaksi**: Hover untuk detail, klik untuk explore
- **Warna**: Kategori (Akademik=Biru, Vokasi=Pink, KIN=Biru Muda)
- **Ukuran kotak**: Proporsional dengan daya tampung

### 2. **Bubble Chart** (Multi-Dimensional)
- **Tujuan**: Perbandingan 146 PTN dengan 3 dimensi
- **Sumbu X**: Total Daya Tampung per PTN
- **Sumbu Y**: Total Peminat 2025
- **Ukuran Bubble**: Rata-rata Rasio Keketatan
- **Insight**: Korelasi supply (daya tampung) vs demand (peminat)

### 3. **Peta Sebaran & Jalur** (Distribution Analysis)
- **Bar Chart 1**: Distribusi peminat per kategori PTN
  - Akademik: 3.3M peminat
  - Vokasi: 600K+ peminat
  - KIN: Minimal
- **Bar Chart 2**: Perbandingan jalur masuk (SNBP vs SNBT)
  - SNBP: ~2M peminat (jalur undangan)
  - SNBT: ~1.9M peminat (ujian)

### 4. **Perbandingan Keketatan** (Top 30 Programs)
- **Tujuan**: Ranking program studi paling ketat
- **Metric**: Rasio Keketatan = Peminat ÷ Daya Tampung
- **Gradasi Warna**:
  - Hijau: Rendah (0-1)
  - Kuning: Sedang (1-2)
  - Oranye: Tinggi (2-3)
  - Merah: Sangat Tinggi (>3)
- **Contoh**: Prodi dengan daya tampung rendah tapi peminat tinggi = sangat ketat

---

## 🎯 Fitur View Fusion

✅ **Multi-View Switching**: Toggle antar 4 visualisasi dengan sekali klik
✅ **Interactive Tooltips**: Hover untuk lihat detail data
✅ **Filter**: Filter berdasarkan Jalur (SNBP/SNBT) dan Kategori (Akademik/Vokasi/KIN)
✅ **Responsive Design**: Otomatis menyesuaikan ukuran layar
✅ **Legend Colors**: Color-coded untuk kemudahan identifikasi

---

## 📊 Data Insights dari Visualisasi

### Dari Treemap:
- **Kategori Akademik**: Paling banyak PTN (mayoritas universitas)
- **Kategori Vokasi**: PTN khusus vokasi/teknik (Politeknik, Institut)
- **Kategori KIN**: Kekhususan (Sekolah Tinggi, dll)

### Dari Bubble Chart:
- Tren positif: Semakin besar PTN, semakin banyak peminat
- Ada outliers: PTN kecil dengan peminat tinggi (ketat)
- Cluster: Akademik terkonsentrasi di area tertentu

### Dari Peta:
- **Total Peminat**: 3.9 Juta orang mendaftar PTN
- **Total Daya Tampung**: 450K kursi
- **Rasio Overall**: ~8.7 peminat per kursi
- SNBP vs SNBT: Hampir seimbang (~50-50)

### Dari Keketatan:
- Program medis/health → sangat ketat (rasio 10+)
- Program STEM → ketat (rasio 3-8)
- Program teknik vokasi → sedang (rasio 1-3)
- Program kurang populer → rendah (rasio <1)

---

## 🛠️ Teknologi Stack

| Komponen | Teknologi |
|----------|-----------|
| **Visualisasi** | D3.js v7 |
| **Data** | Python + openpyxl |
| **Frontend** | HTML5, CSS3 |
| **Server** | Python http.server |

---

## 📁 File Structure

```
visualization/
├── index.html           # Main page
├── css/
│   └── style.css       # Styling
├── js/
│   ├── d3-utils.js     # Utilities & color scales
│   ├── treemap.js      # Treemap module
│   ├── bubble.js       # Bubble chart module
│   ├── map.js          # Map & distribution module
│   ├── comparison.js   # Comparison chart module
│   └── main.js         # Controller & view switching
├── data/
│   ├── raw.json              # 10,282 data rows
│   ├── hierarchy.json        # Treemap hierarchy
│   ├── ptn_stats.json        # PTN aggregated stats
│   ├── kategori_summary.json # Category summary
│   ├── jalur_stats.json      # Jalur stats
│   └── top_keketatan.json    # Top 100 keketatan
├── scripts/
│   └── prepare-data.js
├── README.md           # Documentation
└── START.sh           # Quick start script
```

---

## 🔄 Alur Data

```
Excel (daya_tampung.xlsx)
         ↓
Python (prepare_data.py)
         ↓
JSON Files (data/*.json)
         ↓
D3.js Modules
         ↓
Browser Visualization
```

---

## 💡 Tips Menggunakan untuk Paper

### 1. **Judul Visualisasi**
"Visualisasi Multi-Dimensi Data Daya Tampung PTN Indonesia 2025 dengan Framework View Fusion"

### 2. **Methodology Section**
> "Penelitian menggunakan framework View Fusion untuk visualisasi multi-dimensi data pendaftaran PTN. Teknik yang diimplementasi mencakup:
> - Treemap untuk hierarchical representation
> - Bubble Chart untuk multi-dimensional comparison
> - Distribution Maps untuk aggregation
> - Interactive legend dan filtering untuk exploratory analysis"

### 3. **Results Section**
Gunakan screenshot dari 4 visualisasi untuk menunjukkan:
- Structural insights (Treemap)
- Comparative analysis (Bubble)
- Distribution patterns (Map)
- Ranking & severity (Keketatan)

### 4. **Discussion**
> "Visualisasi interaktif memungkinkan stakeholder (student, PTN, government) untuk:
> - Understand capacity vs demand
> - Identify tight/loose programs
> - Compare across categories
> - Make informed decisions"

---

## 🐛 Troubleshooting

**Q: Visualisasi tidak muncul**
- Pastikan server running di `http://localhost:8080`
- Check browser console untuk error (F12)
- Refresh browser dengan Ctrl+Shift+R (hard refresh)

**Q: Data tidak load**
- Verify `data/*.json` files exist
- Check CORS header (Should be OK dengan same-origin)
- Check browser console network tab

**Q: Filter tidak bekerja**
- Filter masih dalam development
- Current version support view switching saja
- Filter akan di-extend di future version

---

## 📝 Citation untuk Paper

Jika menggunakan framework ini untuk publikasi, cite:
```
View Fusion Framework Implementation untuk Visualisasi Data PTN
[Your Name] (2026)
Implementasi D3.js untuk Interactive Multi-Dimensional Education Data Visualization
```

---

## 📞 Support

Untuk questions atau issues:
1. Check browser console (F12 → Console tab)
2. Check data files di visualization/data/
3. Review d3-utils.js untuk color scales & helpers

Happy Visualizing! 🎉
