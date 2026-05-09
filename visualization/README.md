# Visualisasi Data Daya Tampung PTN Indonesia

Dashboard interaktif berbasis D3.js untuk visualisasi multi-dimensi data pendaftaran PTN 2025.

## 📊 Fitur Visualisasi

### 1. **Treemap Hierarki** 
- Struktur: Kategori PTN → PTN → Program Studi
- Ukuran kotak = Daya Tampung
- Warna = Kategori (Akademik/Vokasi/KIN)
- Interaktif: Hover untuk detail

### 2. **Bubble Chart**
- Sumbu X: Total Daya Tampung per PTN
- Sumbu Y: Total Peminat 2025
- Ukuran Bubble: Rata-rata Rasio Keketatan
- Visualisasi korelasi antara supply dan demand

### 3. **Peta Kategori & Jalur**
- Bar chart distribusi peminat per kategori PTN
- Perbandingan jalur masuk (SNBP vs SNBT)
- Statistik ringkas per kategori

### 4. **Perbandingan Keketatan**
- Top 30 Program Studi paling ketat
- Horizontal bar chart dengan gradasi warna
- Detail prodi, PTN, jenjang, dan rasio keketatan

## 🛠️ Teknologi

- **D3.js v7**: Visualisasi data interaktif
- **HTML5 & CSS3**: UI/UX responsif
- **Python**: Data preparation & processing
- **Excel**: Source data

## 📁 Struktur Project

```
visualization/
├── index.html          # Main HTML
├── css/
│   └── style.css       # Styling
├── js/
│   ├── d3-utils.js     # D3 utilities & helpers
│   ├── treemap.js      # Treemap visualization
│   ├── bubble.js       # Bubble chart
│   ├── map.js          # Map & distribution
│   ├── comparison.js   # Comparison chart
│   └── main.js         # Main controller
├── data/               # Generated JSON files
│   ├── raw.json
│   ├── hierarchy.json
│   ├── ptn_stats.json
│   ├── kategori_summary.json
│   ├── jalur_stats.json
│   └── top_keketatan.json
└── scripts/
    └── prepare-data.js
```

## 🚀 Cara Menjalankan

### 1. Prepare Data (satu kali)
```bash
python scripts/prepare_data.py
```

### 2. Start Local Server
```bash
# Windows PowerShell
python -m http.server 8080

# Atau install http-server
npm install -g http-server
http-server -p 8080
```

### 3. Buka di Browser
```
http://localhost:8080
```

## 📊 Data Structure

### Raw Data (10,282 baris)
Kolom: Jalur, PTN, Kategori, Prodi, Jenjang, Daya Tampung, Peminat 2025, Rasio Keketatan

### Hierarchy (Treemap)
```json
{
  "name": "PTN Indonesia",
  "children": [
    {
      "name": "Akademik",
      "children": [
        {
          "name": "ITB",
          "value": 2500,
          "children": [...]
        }
      ]
    }
  ]
}
```

### PTN Stats (Bubble)
```json
[
  {
    "ptn": "ITB",
    "kategori": "Akademik",
    "total_prodi": 47,
    "total_daya": 2500,
    "total_peminat": 45000,
    "avg_rasio": 18.5
  }
]
```

## 🎨 View Fusion Framework

Implementasi multi-view visualization dengan:
- **View Switching**: Toggle antar 4 visualisasi utama
- **Filtering**: Filter berdasarkan Jalur dan Kategori
- **Interactive Selection**: Hover untuk detail
- **Responsive Design**: Menyesuaikan dengan ukuran layar
- **Shared State**: Antar view terhubung via global state

## 📝 Penggunaan untuk Paper SINTA 2

### Referensi Metodologi
Visualisasi menggunakan framework dari paper "View Fusion" untuk:
- **Treemap**: Hierarchical data representation
- **Bubble Chart**: Multi-dimensional comparison
- **Distribution Maps**: Spatial aggregation
- **Comparison Charts**: Ranking & keketatan analysis

### Data vs Domain
- Data: Pendaftaran PTN 2025 Indonesia
- Metode: Teknik visualisasi multi-dimensi
- Positioning: Aplikasi view fusion framework ke domain pendidikan

## 🔧 Kustomisasi

### Mengubah Warna
Edit `colorScale` di `js/d3-utils.js`:
```javascript
const colorScale = {
    kategori: d3.scaleOrdinal()
        .domain(['Akademik', 'Vokasi', 'KIN'])
        .range(['#color1', '#color2', '#color3'])
};
```

### Menambah Filter
Edit `js/main.js` dan `index.html`:
1. Tambah `<select>` di HTML
2. Setup listener di `setupFilters()`
3. Implement filter logic di `applyFilters()`

### Menambah Visualisasi
1. Buat `js/yourvis.js` dengan function `initYourvis()` dan `renderYourvis(data)`
2. Tambah button di HTML
3. Register di `setupViewSwitching()`
4. Include script di HTML

## 💡 Tips Pengembangan

```javascript
// Debug di browser console
window.visualization.state              // Lihat current state
window.visualization.refresh()          // Refresh visualisasi
window.visualization.switchView('bubble') // Switch ke bubble
```

## 📖 Dokumentasi Lengkap

Setiap modul memiliki comments yang lengkap untuk memudahkan custom development.

---

**Version**: 1.0.0  
**Created**: 2026  
**Purpose**: Paper SINTA 2 - Visualisasi Data Daya Tampung PTN Indonesia
