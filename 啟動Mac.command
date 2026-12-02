#!/bin/bash
cd "$(dirname "$0")"
echo "CPA Study Desk｜正在檢查執行環境..."
if ! command -v node >/dev/null 2>&1 || ! command -v npm >/dev/null 2>&1; then
  echo "找不到 Node.js / npm。請先安裝 Node.js LTS：https://nodejs.org/"
  read -r -p "按 Enter 結束..."
  exit 1
fi
if [ ! -d node_modules ]; then
  echo "第一次啟動：正在安裝必要套件，請保持網路連線..."
  npm install || { echo "套件安裝失敗。請檢查網路或在終端機執行 npm install。"; read -r -p "按 Enter 結束..."; exit 1; }
fi
npm start
