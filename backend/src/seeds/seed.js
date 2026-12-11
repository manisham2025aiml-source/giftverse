require('dotenv').config();
const { connectDB, disconnectDB } = require('../config/db');
const User = require('../models/User');
const Company = require('../models/Company');
const Artisan = require('../models/Artisan');
const Product = require('../models/Product');
const Hamper = require('../models/Hamper');
const Quotation = require('../models/Quotation');
const Order = require('../models/Order');
const { PRODUCT_SEED_CATALOG } = require('./seedData');

async function runSeed({ closeAfter = true } = {}) {
  if (closeAfter) {
    await connectDB();
  }

  const existingCount = await User.countDocuments();
  if (existingCount > 0 && !process.env.FORCE_RESEED) {
    console.log(`[Seed] Database already contains ${existingCount} users. Skipping seed (set FORCE_RESEED=true to reset).`);
    if (closeAfter) await disconnectDB();
    return { skipped: true };
  }

  if (process.env.FORCE_RESEED === 'true') {
    await Promise.all([
      User.deleteMany({}),
      Company.deleteMany({}),
      Artisan.deleteMany({}),
      Product.deleteMany({}),
      Hamper.deleteMany({}),
      Quotation.deleteMany({}),
      Order.deleteMany({}),
    ]);
  }

  // 1. Companies
  const [zentrix, kottravaiOps, meridian] = await Company.create([
    {
      name: 'Zentrix Tech Pvt Ltd',
      industry: 'Enterprise Software & AI',
      gstNumber: '33AAACZ1234F1Z5',
      address: 'Tidel Park, Taramani, Chennai 600113',
      city: 'Chennai',
      state: 'Tamil Nadu',
      sustainabilityGoal: 'Zero Single-Use Plastic Diwali & Onboarding Gifting',
      employeeCount: 200,
      isDemo: true,
    },
    {
      name: 'Kottravai GIFTVERSE Operations',
      industry: 'Sustainable Corporate Gifting',
      gstNumber: '33AAACK9999K1Z2',
      address: 'RS Puram, Coimbatore 641002',
      city: 'Coimbatore',
      state: 'Tamil Nadu',
      sustainabilityGoal: 'Empowering 500+ Rural Women & Local Artisans',
      employeeCount: 45,
      isDemo: true,
    },
    {
      name: 'Meridian FinServe India',
      industry: 'Financial Services',
      gstNumber: '29AAACM5678L1Z9',
      address: 'Indiranagar, Bengaluru 560038',
      city: 'Bengaluru',
      state: 'Karnataka',
      sustainabilityGoal: '85+ Avg EcoScore Across Client Hampers',
      employeeCount: 350,
      isDemo: true,
    },
  ]);

  // 2. Demo Users (Passwords hashed automatically by User pre-save hook)
  const buyer = await User.create({
    name: 'Ananya Krishnan',
    email: 'buyer@kottravai.demo',
    password: 'Demo@123',
    role: 'buyer',
    companyName: zentrix.name,
    companyId: zentrix._id,
    region: 'Chennai, Tamil Nadu',
    isDemo: true,
  });

  const sellerMeenakshi = await User.create({
    name: 'Meenakshi Sundaram',
    email: 'seller@kottravai.demo',
    password: 'Demo@123',
    role: 'seller',
    companyName: 'Kaveri Bamboo & Craft Guild (Sample Demo)',
    region: 'Thanjavur, Tamil Nadu',
    isDemo: true,
  });

  const sellerKarthik = await User.create({
    name: 'Karthikeyan Muthu',
    email: 'pottery@kottravai.demo',
    password: 'Demo@123',
    role: 'seller',
    companyName: 'Chettinad Terracotta & Clay Studio (Sample Demo)',
    region: 'Karaikudi, Tamil Nadu',
    isDemo: true,
  });

  const sellerLakshmi = await User.create({
    name: 'Lakshmi Narayanan',
    email: 'weaves@kottravai.demo',
    password: 'Demo@123',
    role: 'seller',
    companyName: 'Coimbatore Organic Looms & Pantry (Sample Demo)',
    region: 'Coimbatore, Tamil Nadu',
    isDemo: true,
  });

  const admin = await User.create({
    name: 'Arjun Raghavan',
    email: 'admin@kottravai.demo',
    password: 'Demo@123',
    role: 'admin',
    companyName: kottravaiOps.name,
    companyId: kottravaiOps._id,
    region: 'Coimbatore, Tamil Nadu',
    isDemo: true,
  });

  const manager = await User.create({
    name: 'Priya Nair',
    email: 'manager@kottravai.demo',
    password: 'Demo@123',
    role: 'manager',
    companyName: zentrix.name,
    companyId: zentrix._id,
    region: 'Chennai, Tamil Nadu',
    isDemo: true,
  });

  // 3. Artisans (Tamil Nadu Sample Demo Artisans)
  const [artisanKaveri, artisanChettinad, artisanCoimbatore] = await Artisan.create([
    {
      name: 'Meenakshi Sundaram',
      studioName: 'Kaveri Bamboo & Craft Guild (Sample Demo)',
      sellerUserId: sellerMeenakshi._id,
      location: 'Thanjavur, Tamil Nadu',
      state: 'Tamil Nadu',
      craftCategory: 'Bamboo Weaving, Brass & Reed Crafts',
      story:
        'A 28-member women-led artisan collective in the Kaveri delta crafting seasoned bamboo keepsake boxes, palm leaf ware, and heritage brass pieces without synthetic plastics.',
      yearsOfExperience: 16,
      artisansSupported: 28,
      verifiedLocalSourcing: true,
      isSampleDemo: true,
    },
    {
      name: 'Karthikeyan Muthu',
      studioName: 'Chettinad Terracotta & Clay Studio (Sample Demo)',
      sellerUserId: sellerKarthik._id,
      location: 'Karaikudi, Tamil Nadu',
      state: 'Tamil Nadu',
      craftCategory: 'Handmade Pottery & Terracotta Planters',
      story:
        'Third-generation potters shaping breathable river-clay planters, kulhads, and stoneware mugs using mineral glazes and solar-dried kilns.',
      yearsOfExperience: 22,
      artisansSupported: 14,
      verifiedLocalSourcing: true,
      isSampleDemo: true,
    },
    {
      name: 'Lakshmi Narayanan',
      studioName: 'Coimbatore Organic Looms & Pantry (Sample Demo)',
      sellerUserId: sellerLakshmi._id,
      location: 'Coimbatore, Tamil Nadu',
      state: 'Tamil Nadu',
      craftCategory: 'Organic Cotton Handloom & Nilgiri Edibles',
      story:
        'Connecting Tiruppur organic cotton weavers with Nilgiri smallholder tea and Pollachi cacao growers for plastic-free corporate hampers.',
      yearsOfExperience: 12,
      artisansSupported: 36,
      verifiedLocalSourcing: true,
      isSampleDemo: true,
    },
  ]);

  await User.findByIdAndUpdate(sellerMeenakshi._id, { artisanId: artisanKaveri._id });
  await User.findByIdAndUpdate(sellerKarthik._id, { artisanId: artisanChettinad._id });
  await User.findByIdAndUpdate(sellerLakshmi._id, { artisanId: artisanCoimbatore._id });

  const sellerMap = {
    meenakshi: sellerMeenakshi._id,
    karthik: sellerKarthik._id,
    lakshmi: sellerLakshmi._id,
  };
  const artisanMap = {
    kaveri: artisanKaveri._id,
    chettinad: artisanChettinad._id,
    coimbatore: artisanCoimbatore._id,
  };

  // 4. Products (42 realistic sustainable products)
  const productDocs = PRODUCT_SEED_CATALOG.map((item) => ({
    ...item,
    sellerId: sellerMap[item.sellerKey],
    artisanId: artisanMap[item.artisanKey],
    imageUrl: `/api/assets/product/${item.sku}.svg`,
    galleryUrls: [`/api/assets/product/${item.sku}.svg`],
  }));

  const createdProducts = await Product.insertMany(productDocs);
  const bySku = Object.fromEntries(createdProducts.map((p) => [p.sku, p]));

  // 5. Sample Curated Hampers (matches Demo Story)
  const hamper1 = await Hamper.create({
    name: 'Diwali Artisan Bamboo Luxe Hamper',
    description: 'Plastic-free, vegan-friendly festive curation featuring Thanjavur bamboo keepsake box, stoneware mug, Nilgiri green tea, and Kumbakonam brass diyas.',
    buyerId: buyer._id,
    companyId: zentrix._id,
    occasion: 'Diwali',
    theme: 'Artisan Heritage',
    boxStyle: 'Handcrafted Bamboo Gift Box',
    ribbonColor: '#C9A96E',
    greetingMessage: 'Wishing you and your family a joyful, sustainable Diwali!',
    items: [
      { productId: bySku['GV-BOX-001']._id, quantity: 1, unitPrice: bySku['GV-BOX-001'].price },
      { productId: bySku['GV-POT-002']._id, quantity: 1, unitPrice: bySku['GV-POT-002'].price },
      { productId: bySku['GV-TEA-010']._id, quantity: 1, unitPrice: bySku['GV-TEA-010'].price },
      { productId: bySku['GV-ART-013']._id, quantity: 1, unitPrice: bySku['GV-ART-013'].price },
    ],
    packagingCost: 60,
    totalPerHamper: 1430,
    avgEcoScore: 92,
    totalWeightGrams: 1320,
    isAiGenerated: true,
    aiRationale: 'Maximizes EcoScore (92/100) under ₹1,500 per head with 100% plastic-free, vegan items from Tamil Nadu artisan guilds.',
    isTemplate: true,
  });

  const hamper2 = await Hamper.create({
    name: 'Zero-Waste Tech Onboarding Kit',
    description: 'Essential sustainable workspace kit with recycled bamboo notebook, reusable steel bottle, desk plant kit, and organic cotton tote.',
    buyerId: buyer._id,
    companyId: zentrix._id,
    occasion: 'Onboarding',
    theme: 'Minimalist Workspace',
    boxStyle: 'Recycled Rigid Magnetic Kraft Box',
    ribbonColor: '#17382D',
    greetingMessage: 'Welcome to Zentrix Tech! Excited to build sustainably together.',
    items: [
      { productId: bySku['GV-STA-003']._id, quantity: 1, unitPrice: bySku['GV-STA-003'].price },
      { productId: bySku['GV-DRK-004']._id, quantity: 1, unitPrice: bySku['GV-DRK-004'].price },
      { productId: bySku['GV-PLT-006']._id, quantity: 1, unitPrice: bySku['GV-PLT-006'].price },
      { productId: bySku['GV-TXT-005']._id, quantity: 1, unitPrice: bySku['GV-TXT-005'].price },
    ],
    packagingCost: 120,
    totalPerHamper: 1120,
    avgEcoScore: 92,
    totalWeightGrams: 1070,
    isAiGenerated: true,
    aiRationale: 'High utility daily workspace essentials eliminating single-use plastic bottles and bags.',
    isTemplate: true,
  });

  // 6. Sample Quotation & Order so Dashboards show realistic live DB metrics
  const quote = await Quotation.create({
    quotationNumber: 'GV-QT-2026-1001',
    buyerId: buyer._id,
    companyId: zentrix._id,
    hamperId: hamper2._id,
    title: 'Q4 New Joiner Welcome Kit (50 Units)',
    quantity: 50,
    lineItems: [
      { productId: bySku['GV-STA-003']._id, name: 'Bamboo Notebook', unitPrice: 180, quantityPerHamper: 1, lineTotal: 9000 },
      { productId: bySku['GV-DRK-004']._id, name: 'Reusable Steel Bottle', unitPrice: 350, quantityPerHamper: 1, lineTotal: 17500 },
      { productId: bySku['GV-PLT-006']._id, name: 'Desk Plant Kit', unitPrice: 250, quantityPerHamper: 1, lineTotal: 12500 },
      { productId: bySku['GV-TXT-005']._id, name: 'Organic Cotton Tote Bag', unitPrice: 220, quantityPerHamper: 1, lineTotal: 11000 },
    ],
    packagingChargePerHamper: 120,
    customizationChargePerHamper: 40,
    deliveryCharge: 1500,
    bulkDiscountPercent: 5,
    bulkDiscountAmount: 2900,
    subtotal: 58000,
    taxableAmount: 56600,
    gstPercent: 18,
    gstAmount: 10188,
    grandTotal: 66788,
    perHamperCost: 1335.76,
    estimatedDeliveryDays: 8,
    validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    status: 'Approved',
  });

  await Order.create({
    orderNumber: 'GV-ORD-2026-5001',
    buyerId: buyer._id,
    companyId: zentrix._id,
    quotationId: quote._id,
    hamperId: hamper2._id,
    campaignName: 'Q4 New Joiner Eco Welcome',
    totalHampers: 50,
    items: [
      { productId: bySku['GV-STA-003']._id, name: 'Bamboo Notebook', unitPrice: 180, quantity: 50 },
      { productId: bySku['GV-DRK-004']._id, name: 'Reusable Steel Bottle', unitPrice: 350, quantity: 50 },
      { productId: bySku['GV-PLT-006']._id, name: 'Desk Plant Kit', unitPrice: 250, quantity: 50 },
      { productId: bySku['GV-TXT-005']._id, name: 'Organic Cotton Tote Bag', unitPrice: 220, quantity: 50 },
    ],
    totalAmount: 66788,
    deliveryAddress: 'Zentrix Tech Pvt Ltd, Tidel Park, Taramani, Chennai 600113',
    status: 'In Production',
    qrSlug: 'zentrix-q4-welcome',
    statusHistory: [
      { status: 'Placed', note: 'Bulk order submitted by Ananya Krishnan' },
      { status: 'Confirmed', note: 'Approved by Finance & Priya Nair' },
      { status: 'In Production', note: 'Artisan assembly underway in Tamil Nadu' },
    ],
  });

  console.log('[Seed] Seeded companies, 6 demo users, 3 Tamil Nadu artisan guilds, 42 sustainable products, 2 hampers, 1 quotation, and 1 order.');
  if (closeAfter) await disconnectDB();
  return { skipped: false, products: createdProducts.length, users: 6 };
}

if (require.main === module) {
  runSeed({ closeAfter: true })
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('[Seed] Failed:', err);
      process.exit(1);
    });
}

module.exports = { runSeed };
