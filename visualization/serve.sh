#!/bin/bash
# Start development server

cd "$(dirname "$0")"

# Check if http-server is installed
if ! command -v http-server &> /dev/null; then
    echo "Installing http-server..."
    npm install -g http-server
fi

echo "🚀 Starting development server..."
echo "📂 Open browser at: http://localhost:8080"
echo "Press Ctrl+C to stop"

http-server -p 8080 -c-1 --cors
