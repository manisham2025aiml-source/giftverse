const express = require('express');
const Product = require('../models/Product');

const router = express.Router();

const CATEGORY_PALETTE = {
  'Eco Stationery': { bg: '#F4EFE4', accent: '#17382D', gold: '#C9A96E', badge: 'STATIONERY' },
  'Bamboo & Woodcraft': { bg: '#EFEAD8', accent: '#234E3C', gold: '#B8894A', badge: 'BAMBOO' },
  'Drinkware & Bottles': { bg: '#E6EFEA', accent: '#102820', gold: '#C9A96E', badge: 'DRINKWARE' },
  'Handmade Pottery': { bg: '#F2E7DE', accent: '#5A3628', gold: '#C9A96E', badge: 'POTTERY' },
  'Organic Edibles & Tea': { bg: '#EDF2E7', accent: '#1F4432', gold: '#B8894A', badge: 'ORGANIC' },
  'Office & Desk': { bg: '#EAECE6', accent: '#17382D', gold: '#C9A96E', badge: 'WORKSPACE' },
  'Artisan Handicrafts': { bg: '#F5ECE0', accent: '#4B2E1E', gold: '#C9A96E', badge: 'ARTISAN' },
  'Plantable & Green': { bg: '#E5EFE4', accent: '#1B4332', gold: '#8AB07D', badge: 'PLANTABLE' },
  'Totes & Textiles': { bg: '#F3EFE6', accent: '#243E36', gold: '#C9A96E', badge: 'HANDLOOM' },
  'Gift Boxes & Packaging': { bg: '#ECE8DC', accent: '#17382D', gold: '#C9A96E', badge: 'GIFT BOX' },
};

function escapeXml(str = '') {
  return String(str).replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c]));
}

/**
 * GET /api/assets/product/:sku.svg
 * Serves reliable, offline-safe luxury SVG artwork for seeded products
 */
router.get('/product/:file', async (req, res) => {
  const sku = req.params.file.replace(/\.svg$/i, '');
  let product = null;
  try {
    product = await Product.findOne({ sku }).select('name category ecoScore price region').lean();
  } catch (e) {
    // fallback if DB not ready
  }

  const palette = CATEGORY_PALETTE[product?.category] || CATEGORY_PALETTE['Gift Boxes & Packaging'];
  const title = escapeXml((product?.name || sku).slice(0, 32));
  const category = escapeXml(palette.badge);
  const eco = product?.ecoScore ?? 90;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" width="600" height="450">
  <defs>
    <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${palette.bg}"/>
      <stop offset="100%" stop-color="#DCE8DD"/>
    </linearGradient>
    <linearGradient id="boxGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${palette.accent}"/>
      <stop offset="100%" stop-color="#102820"/>
    </linearGradient>
  </defs>
  <rect width="600" height="450" fill="url(#g1)"/>
  <circle cx="510" cy="85" r="110" fill="${palette.gold}" opacity="0.14"/>
  <circle cx="90" cy="380" r="130" fill="${palette.accent}" opacity="0.08"/>
  <rect x="34" y="30" width="132" height="30" rx="15" fill="${palette.accent}"/>
  <text x="100" y="50" text-anchor="middle" font-family="Georgia, serif" font-size="12" font-weight="bold" letter-spacing="1.5" fill="#F8F4E9">${category}</text>
  <rect x="444" y="30" width="122" height="30" rx="15" fill="#FFFFFF" stroke="${palette.gold}" stroke-width="1.5"/>
  <text x="505" y="50" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="${palette.accent}">ECO ${eco}/100</text>
  <g transform="translate(300, 210)">
    <rect x="-105" y="-65" width="210" height="135" rx="22" fill="url(#boxGrad)" opacity="0.95"/>
    <rect x="-92" y="-52" width="184" height="109" rx="16" fill="none" stroke="${palette.gold}" stroke-width="2" opacity="0.7"/>
    <path d="M-25,18 C-25,-18 10,-32 32,-26 C26,-4 10,20 -25,18 Z" fill="${palette.gold}" opacity="0.92"/>
    <path d="M-25,18 C-4,4 14,-8 28,-22" stroke="#F8F4E9" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <circle cx="-38" cy="-16" r="10" fill="#F8F4E9" opacity="0.85"/>
  </g>
  <rect x="40" y="330" width="520" height="84" rx="16" fill="#FFFFFF" opacity="0.92"/>
  <text x="300" y="366" text-anchor="middle" font-family="Georgia, serif" font-size="21" font-weight="bold" fill="#17382D">${title}</text>
  <text x="300" y="394" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" fill="#4A5D53">GIFTVERSE AI • Sustainable Corporate Collection</text>
</svg>`;

  res.setHeader('Content-Type', 'image/svg+xml');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.send(svg);
});

module.exports = router;
