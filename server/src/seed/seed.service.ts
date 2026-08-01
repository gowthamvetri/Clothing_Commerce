import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { User } from '../users/schemas/user.schema';
import { Category } from '../categories/schemas/category.schema';
import { Product } from '../products/schemas/product.schema';
import { Fabric } from '../fabrics/schemas/fabric.schema';
import { Coupon } from '../coupons/schemas/coupon.schema';
import { Banner } from '../banners/schemas/banner.schema';

@Injectable()
export class SeedService implements OnModuleInit {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    @InjectModel(Category.name) private catModel: Model<Category>,
    @InjectModel(Product.name) private prodModel: Model<Product>,
    @InjectModel(Fabric.name) private fabricModel: Model<Fabric>,
    @InjectModel(Coupon.name) private couponModel: Model<Coupon>,
    @InjectModel(Banner.name) private bannerModel: Model<Banner>,
  ) {}

  async onModuleInit() { await this.seed(); }

  async seed() {
    if (await this.userModel.countDocuments() === 0) {
      console.log('Seeding database...');
      const hp = await bcrypt.hash('admin123', 10);
      await this.userModel.create({ name: 'Admin', email: 'admin@store.com', password: hp, role: 'admin' });
      
      const cats = await this.catModel.insertMany([
        { name: 'T-Shirts', slug: 't-shirts' }, { name: 'Hoodies', slug: 'hoodies' },
        { name: 'Tote Bags', slug: 'tote-bags' }, { name: 'Mugs', slug: 'mugs' },
        { name: 'Phone Cases', slug: 'phone-cases' }, { name: 'Posters', slug: 'posters' }
      ]);
      
      await this.prodModel.insertMany(Array(12).fill(0).map((_,i) => ({
        name: `Product ${i+1}`, sku: `PROD-${i+1}`, description: 'Sample description',
        category: cats[0].name, basePrice: 499, stock: 100, images: ['/sample.jpg'], colors: ['Black'], sizes: ['M'], isActive: true
      })));
      
      await this.fabricModel.insertMany(Array(6).fill(0).map((_,i) => ({
        name: `Fabric ${i+1}`, sku: `FAB-${i+1}`, author: 'Designer', category: 'Cotton', image: '/fabric.jpg', price: 199, isActive: true
      })));
      
      await this.couponModel.insertMany([
        { code: 'WELCOME10', discountType: 'percent', discountValue: 10 },
        { code: 'SUMMER20', discountType: 'percent', discountValue: 20 },
        { code: 'FLAT500', discountType: 'fixed', discountValue: 500 },
        { code: 'STUDIO15', discountType: 'percent', discountValue: 15 }
      ]);
      
      await this.bannerModel.insertMany(Array(3).fill(0).map((_,i) => ({
        title: `Banner ${i+1}`, image: '/banner.jpg', position: 'hero', isActive: true
      })));
      console.log('Seeding completed.');
    }
  }
}
