// Script untuk convert Excel ke JSON
// Run dengan: node scripts/prepare-data.js

const fs = require('fs');
const path = require('path');

// Data sudah ada di folder Data/daya_tampung.xlsx
// Akan di-convert ke JSON format yang optimal untuk D3.js

console.log('Data preparation script');
console.log('Pastikan file Data/daya_tampung.xlsx sudah ada');
console.log('Kemudian jalankan: python scripts/prepare_data.py');
