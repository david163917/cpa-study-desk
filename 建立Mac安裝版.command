#!/bin/bash
cd "$(dirname "$0")"
if ! command -v npm >/dev/null 2>&1; then echo "請先安裝 Node.js LTS。"; read -r; exit 1; fi
if [ ! -d node_modules ]; then npm install || exit 1; fi
npm run dist:mac
if [ -d dist ]; then open dist; fi
read -r -p "完成。按 Enter 結束..."
