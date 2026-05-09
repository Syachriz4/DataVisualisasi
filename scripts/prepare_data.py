import openpyxl
import json
import os
from collections import defaultdict

# Path
excel_file = 'Data/daya_tampung.xlsx'
output_dir = 'visualization/data'
os.makedirs(output_dir, exist_ok=True)

print("📊 Membaca file Excel...")
wb = openpyxl.load_workbook(excel_file)
ws = wb.active

# Ambil headers
headers = [cell.value for cell in ws[1]]
print(f"✓ Headers: {headers}")

# Parse data
data = []
for row in ws.iter_rows(min_row=2, values_only=True):
    if any(row):  # Skip empty rows
        record = dict(zip(headers, row))
        # Ensure numeric fields
        try:
            record['Daya Tampung'] = int(record.get('Daya Tampung') or 0)
            record['Peminat 2025'] = int(record.get('Peminat 2025') or 0)
            record['Rasio Keketatan'] = float(record.get('Rasio Keketatan') or 0)
        except:
            pass
        data.append(record)

print(f"✓ Total data: {len(data)} baris")

# ===== 1. Raw Data =====
with open(f'{output_dir}/raw.json', 'w', encoding='utf-8') as f:
    json.dump(data, f, ensure_ascii=False, indent=2)
print(f"✓ Saved: raw.json ({len(data)} records)")

# ===== 2. Hierarchy untuk Treemap =====
# Structure: Kategori -> PTN -> Prodi
hierarchy = defaultdict(lambda: defaultdict(lambda: {'children': [], 'total_daya': 0, 'total_peminat': 0}))

for record in data:
    kategori = record.get('Kategori', 'Unknown')
    ptn = record.get('PTN', 'Unknown')
    
    hierarchy[kategori][ptn]['children'].append({
        'name': record.get('Prodi', 'Unknown'),
        'jenjang': record.get('Jenjang', ''),
        'daya_tampung': record.get('Daya Tampung', 0),
        'peminat': record.get('Peminat 2025', 0),
        'rasio_keketatan': record.get('Rasio Keketatan', 0),
    })
    hierarchy[kategori][ptn]['total_daya'] += record.get('Daya Tampung', 0)
    hierarchy[kategori][ptn]['total_peminat'] += record.get('Peminat 2025', 0)

# Convert to tree structure
tree_data = {
    'name': 'PTN Indonesia',
    'children': []
}

for kategori, ptns in hierarchy.items():
    kategori_node = {
        'name': kategori,
        'kategori': kategori,
        'children': []
    }
    
    for ptn, ptn_data in ptns.items():
        ptn_node = {
            'name': ptn,
            'ptn': ptn,
            'value': ptn_data['total_daya'],
            'peminat': ptn_data['total_peminat'],
            'children': ptn_data['children']
        }
        kategori_node['children'].append(ptn_node)
    
    tree_data['children'].append(kategori_node)

with open(f'{output_dir}/hierarchy.json', 'w', encoding='utf-8') as f:
    json.dump(tree_data, f, ensure_ascii=False, indent=2)
print(f"✓ Saved: hierarchy.json (untuk Treemap)")

# ===== 3. Aggregated Data untuk Bubble Chart =====
# Group by PTN
ptn_stats = defaultdict(lambda: {
    'ptn': '',
    'kategori': '',
    'total_prodi': 0,
    'total_daya': 0,
    'total_peminat': 0,
    'avg_rasio': 0
})

for record in data:
    ptn = record.get('PTN', 'Unknown')
    ptn_stats[ptn]['ptn'] = ptn
    ptn_stats[ptn]['kategori'] = record.get('Kategori', '')
    ptn_stats[ptn]['total_prodi'] += 1
    ptn_stats[ptn]['total_daya'] += record.get('Daya Tampung', 0)
    ptn_stats[ptn]['total_peminat'] += record.get('Peminat 2025', 0)

# Hitung average rasio
for record in data:
    ptn = record.get('PTN', 'Unknown')
    rasio = record.get('Rasio Keketatan', 0)
    if rasio:
        if ptn_stats[ptn]['avg_rasio'] == 0:
            ptn_stats[ptn]['avg_rasio'] = rasio
        else:
            ptn_stats[ptn]['avg_rasio'] = (ptn_stats[ptn]['avg_rasio'] + rasio) / 2

bubble_data = list(ptn_stats.values())
with open(f'{output_dir}/ptn_stats.json', 'w', encoding='utf-8') as f:
    json.dump(bubble_data, f, ensure_ascii=False, indent=2)
print(f"✓ Saved: ptn_stats.json ({len(bubble_data)} PTN)")

# ===== 4. Kategori Summary =====
kategori_summary = defaultdict(lambda: {
    'kategori': '',
    'total_ptn': 0,
    'total_prodi': 0,
    'total_daya': 0,
    'total_peminat': 0,
    'avg_rasio': 0
})

for record in data:
    kategori = record.get('Kategori', 'Unknown')
    kategori_summary[kategori]['kategori'] = kategori
    kategori_summary[kategori]['total_daya'] += record.get('Daya Tampung', 0)
    kategori_summary[kategori]['total_peminat'] += record.get('Peminat 2025', 0)

for record in data:
    kategori = record.get('Kategori', 'Unknown')
    kategori_summary[kategori]['total_prodi'] += 1

# Count unique PTN per kategori
ptn_per_kategori = defaultdict(set)
for record in data:
    ptn_per_kategori[record.get('Kategori', 'Unknown')].add(record.get('PTN', 'Unknown'))

for kategori in kategori_summary:
    kategori_summary[kategori]['total_ptn'] = len(ptn_per_kategori[kategori])

kategori_data = list(kategori_summary.values())
with open(f'{output_dir}/kategori_summary.json', 'w', encoding='utf-8') as f:
    json.dump(kategori_data, f, ensure_ascii=False, indent=2)
print(f"✓ Saved: kategori_summary.json")

# ===== 5. Jalur Comparison =====
jalur_stats = defaultdict(lambda: {
    'jalur': '',
    'total_prodi': 0,
    'total_daya': 0,
    'total_peminat': 0,
    'keketatan': []
})

for record in data:
    jalur = record.get('Jalur', 'Unknown')
    jalur_stats[jalur]['jalur'] = jalur
    jalur_stats[jalur]['total_prodi'] += 1
    jalur_stats[jalur]['total_daya'] += record.get('Daya Tampung', 0)
    jalur_stats[jalur]['total_peminat'] += record.get('Peminat 2025', 0)
    jalur_stats[jalur]['keketatan'].append(record.get('Rasio Keketatan', 0))

jalur_data = list(jalur_stats.values())
with open(f'{output_dir}/jalur_stats.json', 'w', encoding='utf-8') as f:
    json.dump(jalur_data, f, ensure_ascii=False, indent=2)
print(f"✓ Saved: jalur_stats.json")

# ===== 6. Top Prodi by Keketatan =====
sorted_prodi = sorted(data, key=lambda x: x.get('Rasio Keketatan', 0), reverse=True)[:100]
with open(f'{output_dir}/top_keketatan.json', 'w', encoding='utf-8') as f:
    json.dump(sorted_prodi, f, ensure_ascii=False, indent=2)
print(f"✓ Saved: top_keketatan.json (Top 100 Prodi)")

print("\n✅ Data preparation complete!")
print(f"📁 Output: {output_dir}/")
