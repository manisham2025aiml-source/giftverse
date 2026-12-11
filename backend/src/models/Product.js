const mongoose = require('mongoose');

const certificateDocSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    issuer: { type: String, default: '' },
    documentUrl: { type: String, default: '' },
    extractedText: { type: String, default: '' },
    claimsChecked: [{ type: String }],
    uploadedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    sku: {
      type: String,
      unique: true,
      sparse: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
      enum: [
        'Eco Stationery',
        'Bamboo & Woodcraft',
        'Drinkware & Bottles',
        'Handmade Pottery',
        'Organic Edibles & Tea',
        'Office & Desk',
        'Artisan Handicrafts',
        'Plantable & Green',
        'Totes & Textiles',
        'Gift Boxes & Packaging',
      ],
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    unitWeightGrams: {
      type: Number,
      default: 250,
    },
    dimensionsCm: {
      length: { type: Number, default: 15 },
      width: { type: Number, default: 12 },
      height: { type: Number, default: 8 },
    },
    stock: {
      type: Number,
      required: true,
      default: 100,
      min: 0,
    },
    minOrderQty: {
      type: Number,
      default: 10,
    },
    imageUrl: {
      type: String,
      required: true,
    },
    galleryUrls: [{ type: String }],
    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    artisanId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Artisan',
    },
    isArtisanProduct: {
      type: Boolean,
      default: false,
    },
    region: {
      type: String,
      default: 'Tamil Nadu, India',
    },
    materials: [{ type: String }],
    packagingType: {
      type: String,
      default: 'Recycled Kraft Box',
    },
    ecoClaims: [{ type: String }],
    dietaryTags: [{ type: String }], // e.g. 'Vegan', 'Vegetarian', 'Organic', 'Plastic-Free'
    occasionTags: [{ type: String }], // e.g. 'Diwali', 'Onboarding', 'Appreciation', 'Milestone'
    ecoScore: {
      type: Number,
      min: 0,
      max: 100,
      default: 78,
    },
    ecoBreakdown: {
      materialsScore: { type: Number, default: 24 },
      packagingScore: { type: Number, default: 20 },
      reusabilityScore: { type: Number, default: 20 },
      localSourcingScore: { type: Number, default: 14 },
      isEstimated: { type: Boolean, default: true },
    },
    certificates: [certificateDocSchema],
    trustBadge: {
      type: String,
      enum: ['Verified', 'Partially Verified', 'Unverified'],
      default: 'Partially Verified',
    },
    trustReason: {
      type: String,
      default: 'Estimated from declared materials and packaging metadata.',
    },
    customizable: {
      type: Boolean,
      default: true,
    },
    customizationOptions: [{ type: String }],
    rating: {
      type: Number,
      default: 4.7,
      min: 0,
      max: 5,
    },
    popularityScore: {
      type: Number,
      default: 80,
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

productSchema.index({ name: 'text', description: 'text', materials: 'text', category: 'text' });

module.exports = mongoose.model('Product', productSchema);
