require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const Category = require('./models/Category');
const HeroSlide = require('./models/HeroSlide');

mongoose.connect(process.env.MONGODB_URI).then(async () => {
  console.log('Connected to MongoDB, seeding...');

  await Category.deleteMany();
  await Product.deleteMany();
  await HeroSlide.deleteMany();

  await Category.insertMany([
    { name: 'Skincare',  slug: 'skincare',  icon: '✨', display_order: 1 },
    { name: 'Haircare',  slug: 'haircare',  icon: '💆', display_order: 2 },
    { name: 'Makeup',    slug: 'makeup',    icon: '💄', display_order: 3 },
    { name: 'Fragrance', slug: 'fragrance', icon: '🌸', display_order: 4 },
    { name: 'Wellness',  slug: 'wellness',  icon: '🌿', display_order: 5 },
  ]);
  console.log('✅ Categories seeded');

  await HeroSlide.insertMany([
    { title: 'Glow Naturally',  subtitle: 'Discover your radiance',   image_url: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1200', link: '/products', is_active: true, order: 1 },
    { title: 'Hair Revival',    subtitle: 'Restore, nourish, shine',  image_url: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=1200', link: '/products', is_active: true, order: 2 },
    { title: 'Summer Radiance', subtitle: 'Protect and glow all day', image_url: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=1200', link: '/products', is_active: true, order: 3 },
  ]);
  console.log('✅ Hero slides seeded');

  await Product.insertMany([
    {
      name: 'Hydrating Gel Moisturizer', slug: 'hydrating-gel-moisturizer',
      short_description: 'Oil-free hydration for all-day freshness',
      description: 'Lightweight gel formula that provides 24-hour hydration. Infused with hyaluronic acid and aloe vera.',
      price: 1299, discount_percentage: 15, brand: 'GlowNaturals', sku: 'SKU-HGEL-001',
      image_url: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500',
      stock_quantity: 148, benefits: ['24-hour hydration', 'Oil-free formula', 'Lightweight texture'],
      rating: 4.5, review_count: 234, is_featured: true, is_trending: true,
      category_name: 'Skincare', category_slug: 'skincare', is_active: true,
    },
    {
      name: 'Vitamin C Brightening Serum', slug: 'vitamin-c-brightening-serum',
      short_description: 'Brighten and even out your skin tone',
      description: 'Powerful brightening serum with 20% Vitamin C that reduces dark spots and evens skin tone.',
      price: 1999, discount_percentage: 20, brand: 'RadiantLux', sku: 'SKU-VITC-002',
      image_url: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500',
      stock_quantity: 99, benefits: ['Reduces dark spots', 'Evens skin tone', 'Boosts collagen'],
      rating: 4.8, review_count: 567, is_featured: true, is_trending: true,
      category_name: 'Skincare', category_slug: 'skincare', is_active: true,
    },
    {
      name: 'Gentle Foaming Cleanser', slug: 'gentle-foaming-cleanser',
      short_description: 'Deep cleanse without the dryness',
      description: 'Sulfate-free foaming cleanser that effectively removes dirt, oil, and makeup.',
      price: 799, discount_percentage: 10, brand: 'PureBeauty', sku: 'SKU-CLNS-003',
      image_url: 'https://images.unsplash.com/photo-1556228852-80c7f6f1d670?w=500',
      stock_quantity: 200, benefits: ['Removes impurities', 'pH balanced', 'Non-drying'],
      rating: 4.3, review_count: 189, is_featured: false, is_trending: true,
      category_name: 'Skincare', category_slug: 'skincare', is_active: true,
    },
    {
      name: 'Retinol Night Cream', slug: 'retinol-night-cream',
      short_description: 'Wake up to younger-looking skin',
      description: 'Advanced anti-aging night cream with encapsulated retinol to reduce fine lines and wrinkles.',
      price: 2499, discount_percentage: 15, brand: 'AgeDefyPro', sku: 'SKU-RETN-004',
      image_url: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=500',
      stock_quantity: 79, benefits: ['Reduces wrinkles', 'Improves texture', 'Boosts collagen'],
      rating: 4.6, review_count: 342, is_featured: true, is_trending: false,
      category_name: 'Skincare', category_slug: 'skincare', is_active: true,
    },
    {
      name: 'Niacinamide Serum', slug: 'niacinamide-serum',
      short_description: 'Minimize pores and control oil',
      description: '10% Niacinamide serum that minimizes pores and controls oil production.',
      price: 1499, discount_percentage: 0, brand: 'ClearSkin', sku: 'SKU-NIAC-005',
      image_url: 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=500',
      stock_quantity: 120, benefits: ['Minimizes pores', 'Controls oil', 'Reduces blemishes'],
      rating: 4.7, review_count: 445, is_featured: false, is_trending: true,
      category_name: 'Skincare', category_slug: 'skincare', is_active: true,
    },
    {
      name: 'Hydrating Sheet Mask Pack', slug: 'hydrating-sheet-mask-pack',
      short_description: 'Instant hydration boost in 20 minutes',
      description: 'Pack of 5 premium sheet masks infused with hyaluronic acid, aloe vera, and collagen.',
      price: 599, discount_percentage: 25, brand: 'MaskLab', sku: 'SKU-MASK-006',
      image_url: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500',
      stock_quantity: 300, benefits: ['Instant hydration', 'Soothing effect', 'Brightens skin'],
      rating: 4.4, review_count: 678, is_featured: false, is_trending: false,
      category_name: 'Skincare', category_slug: 'skincare', is_active: true,
    },
    {
      name: 'SPF 50 Sunscreen Lotion', slug: 'spf50-sunscreen-lotion',
      short_description: 'Maximum sun protection, no white cast',
      description: 'Broad-spectrum SPF 50 sunscreen that protects against UVA and UVB rays.',
      price: 1199, discount_percentage: 10, brand: 'SunShield', sku: 'SKU-SUN-007',
      image_url: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500',
      stock_quantity: 180, benefits: ['SPF 50 protection', 'Water-resistant', 'No white cast'],
      rating: 4.5, review_count: 389, is_featured: true, is_trending: false,
      category_name: 'Skincare', category_slug: 'skincare', is_active: true,
    },
    {
      name: 'Under Eye Cream', slug: 'under-eye-cream',
      short_description: 'Bright eyes, refreshed look',
      description: 'Specialized eye cream targeting dark circles, puffiness, and fine lines.',
      price: 1899, discount_percentage: 15, brand: 'BrightEyes', sku: 'SKU-EYE-008',
      image_url: 'https://images.unsplash.com/photo-1570554886111-e80fcca6a029?w=500',
      stock_quantity: 90, benefits: ['Reduces dark circles', 'Diminishes puffiness', 'Smooths fine lines'],
      rating: 4.6, review_count: 234, is_featured: false, is_trending: true,
      category_name: 'Skincare', category_slug: 'skincare', is_active: true,
    },
    {
      name: 'Argan Oil Shampoo', slug: 'argan-oil-shampoo',
      short_description: 'Nourish and strengthen with every wash',
      description: 'Sulfate-free shampoo enriched with pure Moroccan argan oil.',
      price: 899, discount_percentage: 10, brand: 'HairRevive', sku: 'SKU-SHAM-009',
      image_url: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=500',
      stock_quantity: 200, benefits: ['Strengthens hair', 'Adds shine', 'Sulfate-free'],
      rating: 4.4, review_count: 456, is_featured: true, is_trending: false,
      category_name: 'Haircare', category_slug: 'haircare', is_active: true,
    },
    {
      name: 'Deep Conditioning Mask', slug: 'deep-conditioning-mask',
      short_description: 'Salon treatment in your shower',
      description: 'Intensive hair mask with keratin and coconut oil that repairs damage.',
      price: 1299, discount_percentage: 15, brand: 'SilkHair', sku: 'SKU-MASK-010',
      image_url: 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=500',
      stock_quantity: 130, benefits: ['Repairs damage', 'Restores moisture', 'Adds shine'],
      rating: 4.7, review_count: 589, is_featured: true, is_new_launch: true,
      category_name: 'Haircare', category_slug: 'haircare', is_active: true,
    },
    {
      name: 'Nourishing Hair Oil', slug: 'nourishing-hair-oil',
      short_description: 'Shine and protection in every drop',
      description: 'Lightweight hair oil blend with argan, jojoba, and vitamin E.',
      price: 699, discount_percentage: 0, brand: 'NaturalRoots', sku: 'SKU-OIL-011',
      image_url: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=500',
      stock_quantity: 250, benefits: ['Controls frizz', 'Heat protection', 'Adds shine'],
      rating: 4.5, review_count: 334, is_new_launch: true,
      category_name: 'Haircare', category_slug: 'haircare', is_active: true,
    },
    {
      name: 'Volumizing Shampoo', slug: 'volumizing-shampoo',
      short_description: 'Boost volume from root to tip',
      description: 'Lightweight volumizing shampoo with biotin and collagen.',
      price: 849, discount_percentage: 10, brand: 'VolumePro', sku: 'SKU-VOL-012',
      image_url: 'https://images.unsplash.com/photo-1556227834-09f1de7a7d14?w=500',
      stock_quantity: 175, benefits: ['Adds volume', 'Lifts roots', 'Lightweight'],
      rating: 4.3, review_count: 267,
      category_name: 'Haircare', category_slug: 'haircare', is_active: true,
    },
  ]);
  console.log('✅ Products seeded');

  console.log('🌸 All data seeded successfully!');
  process.exit();
}).catch(err => { console.error('❌ Seed error:', err); process.exit(1); });
