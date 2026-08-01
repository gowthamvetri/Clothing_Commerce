import mongoose from 'mongoose';
import * as bcrypt from 'bcrypt';
import { UserSchema } from './users/schemas/user.schema';
import { CategorySchema } from './categories/schemas/category.schema';
import { ProductSchema } from './products/schemas/product.schema';
import { BannerSchema } from './banners/schemas/banner.schema';

const MONGO_URI = process.env.MONGODB_URI || 'mongodb+srv://gowthamvetriii:gowtham@cluster0.8iqj7nk.mongodb.net/?appName=Cluster0';

async function seed() {
  try {
    console.log('Connecting to database...');
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    const User = mongoose.model('User', UserSchema);
    const Category = mongoose.model('Category', CategorySchema);
    const Product = mongoose.model('Product', ProductSchema);
    const Banner = mongoose.model('Banner', BannerSchema);

    console.log('Clearing existing data...');
    await User.deleteMany({});
    await Category.deleteMany({});
    await Product.deleteMany({});
    await Banner.deleteMany({});

    console.log('Creating admin user...');
    const hp = await bcrypt.hash('admin123', 10);
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@studiocommerce.com',
      password: hp,
      role: 'admin'
    });

    console.log('Creating categories...');
    const categoriesList = [
      { name: 'Streetwear', slug: 'streetwear', image: 'https://picsum.photos/200' },
      { name: 'Essentials', slug: 'essentials', image: 'https://picsum.photos/200' },
      { name: 'Accessories', slug: 'accessories', image: 'https://picsum.photos/200' },
      { name: 'Outerwear', slug: 'outerwear', image: 'https://picsum.photos/200' },
      { name: 'Footwear', slug: 'footwear', image: 'https://picsum.photos/200' }
    ];
    
    const catData = categoriesList.map(c => ({
      ...c,
      description: `Shop the latest ${c.name} collection.`,
    }));
    const categories = await Category.insertMany(catData);

    console.log('Creating products...');
    const realisticProducts = [
      { name: 'Heavyweight Blank Tee', category: 'Essentials', price: 25, img: 'https://picsum.photos/200/1' },
      { name: 'Urban Cargo Pants', category: 'Streetwear', price: 65, img: 'https://picsum.photos/200/2' },
      { name: 'Minimalist Hoodie', category: 'Essentials', price: 45, img: 'https://picsum.photos/200/3' },
      { name: 'Distressed Denim Jacket', category: 'Outerwear', price: 85, img: 'https://picsum.photos/200/4' },
      { name: 'Canvas Tote Bag', category: 'Accessories', price: 15, img: 'https://picsum.photos/200/5' },
      { name: 'Retro High-Top Sneakers', category: 'Footwear', price: 110, img: 'https://picsum.photos/200/6' },
      { name: 'Oversized Graphic Tee', category: 'Streetwear', price: 30, img: 'https://picsum.photos/200/7' },
      { name: 'Corduroy Overshirt', category: 'Outerwear', price: 55, img: 'https://picsum.photos/200/8' },
      { name: 'Chunky Knit Beanie', category: 'Accessories', price: 20, img: 'https://picsum.photos/200/9' },
      { name: 'Classic Crewneck Sweater', category: 'Essentials', price: 40, img: 'https://picsum.photos/200/10' },
      { name: 'Tactical Vest', category: 'Streetwear', price: 75, img: 'https://picsum.photos/200/11' },
      { name: 'Leather Chelsea Boots', category: 'Footwear', price: 140, img: 'https://picsum.photos/200/12' },
      { name: 'Puffer Jacket', category: 'Outerwear', price: 95, img: 'https://picsum.photos/200/13' },
      { name: 'Ribbed Knit Socks', category: 'Accessories', price: 10, img: 'https://picsum.photos/200/14' },
      { name: 'Track Pants', category: 'Streetwear', price: 50, img: 'https://picsum.photos/200/15' },
      { name: 'Basic Long Sleeve', category: 'Essentials', price: 28, img: 'https://picsum.photos/200/16' },
      { name: 'Running Sneakers', category: 'Footwear', price: 125, img: 'https://picsum.photos/200/17' },
      { name: 'Windbreaker', category: 'Outerwear', price: 70, img: 'https://picsum.photos/200/18' },
      { name: 'Silver Chain Necklace', category: 'Accessories', price: 35, img: 'https://picsum.photos/200/19' },
      { name: 'Flannel Shirt', category: 'Essentials', price: 42, img: 'https://picsum.photos/200/20' },
      { name: 'Skate Shoes', category: 'Footwear', price: 90, img: 'https://picsum.photos/200/21' },
      { name: 'Waterproof Anorak', category: 'Outerwear', price: 110, img: 'https://picsum.photos/200/22' },
      { name: 'Leather Belt', category: 'Accessories', price: 45, img: 'https://picsum.photos/200/23' },
      { name: 'Slip-on Sneakers', category: 'Footwear', price: 65, img: 'https://picsum.photos/200/24' },
      { name: 'Utility Vest', category: 'Streetwear', price: 85, img: 'https://picsum.photos/200/25' }
    ];

    const productsData = realisticProducts.map((p, i) => ({
      name: p.name,
      sku: `SKU-${1000 + i}`,
      description: `Experience the comfort and style of our ${p.name}. Crafted with premium materials for maximum durability.`,
      category: p.category,
      basePrice: p.price,
      stock: Math.floor(Math.random() * 100) + 20,
      images: [p.img],
      colors: ['Black', 'White', 'Navy'],
      sizes: ['S', 'M', 'L', 'XL'],
      isActive: true
    }));
    
    const products = await Product.insertMany(productsData);

    console.log('Creating banners...');
    const bannersList = [
      { title: 'Summer Collection 2026', img: 'https://picsum.photos/200' },
      { title: 'Premium Streetwear', img: 'https://picsum.photos/200' },
      { title: 'New Arrivals: Footwear', img: 'https://picsum.photos/200' }
    ];
    const bannersData = bannersList.map((b) => ({
      title: b.title,
      image: b.img,
      position: 'hero',
      isActive: true
    }));
    const banners = await Banner.insertMany(bannersData);

    console.log('Seeding completed successfully!');
    console.log(`\nSummary:`);
    console.log(`- 1 Admin User created: ${admin.email}`);
    console.log(`- ${categories.length} Categories created`);
    console.log(`- ${products.length} Products created`);
    console.log(`- ${banners.length} Banners created`);

  } catch (error) {
    console.error('Error seeding data:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from database');
  }
}

seed();
