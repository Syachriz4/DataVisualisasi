#!/bin/bash
# Quick start untuk Visualisasi Data PTN

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}═══════════════════════════════════════${NC}"
echo -e "${BLUE}  Visualisasi Data Daya Tampung PTN${NC}"
echo -e "${BLUE}═══════════════════════════════════════${NC}"

# Check if in correct directory
if [ ! -f "index.html" ]; then
    echo "Error: Silakan jalankan script dari folder visualization/"
    exit 1
fi

# Start server
echo -e "\n${GREEN}✓ Starting HTTP Server...${NC}"
echo "Open: http://localhost:8080"
echo "Press Ctrl+C to stop"

python -m http.server 8080
