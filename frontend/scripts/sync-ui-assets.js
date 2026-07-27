#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const srcDir = path.resolve(__dirname, '..', '..', 'UI', 'ui');
const outDir = path.resolve(__dirname, '..', 'public', 'assets');

if (!fs.existsSync(srcDir)) {
  console.error('Source UI assets directory not found:', srcDir);
  process.exit(1);
}

fs.mkdirSync(outDir, { recursive: true });

const allowed = ['.png', '.jpg', '.jpeg', '.webp', '.svg'];
const files = fs.readdirSync(srcDir).filter(f => allowed.includes(path.extname(f).toLowerCase()));

files.forEach((f) => {
  const src = path.join(srcDir, f);
  // normalize name
  const base = f.replace(/[^a-z0-9.-]+/gi, '-').toLowerCase();
  const dest = path.join(outDir, base);
  fs.copyFileSync(src, dest);
  console.log('Copied', src, '->', dest);
});

if (files.length === 0) console.log('No image files found to copy.');
