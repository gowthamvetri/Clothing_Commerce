import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order } from '../orders/schemas/order.schema';
import { User } from '../users/schemas/user.schema';
import { Product } from '../products/schemas/product.schema';

@Injectable()
export class AdminService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<Order>,
    @InjectModel(User.name) private userModel: Model<User>,
    @InjectModel(Product.name) private productModel: Model<Product>,
  ) {}

  async getDashboardStats() {
    const [totalOrders, totalCustomers, totalProducts, recentOrders, lowStockProducts, revenueData] = await Promise.all([
      this.orderModel.countDocuments(),
      this.userModel.countDocuments({ role: 'user' }),
      this.productModel.countDocuments(),
      this.orderModel.find().sort({ createdAt: -1 }).limit(5).populate('userId', 'name').exec(),
      this.productModel.find({ stock: { $lt: 10 } }).exec(),
      this.orderModel.aggregate([{ $group: { _id: null, total: { $sum: '$totalAmount' } } }])
    ]);
    return {
      totalRevenue: revenueData[0]?.total || 0,
      totalOrders,
      totalCustomers,
      totalProducts,
      recentOrders,
      lowStockProducts
    };
  }

  async getReports(startDate: string, endDate: string) {
    const match = {};
    if (startDate && endDate) {
      match['createdAt'] = { $gte: new Date(startDate), $lte: new Date(endDate) };
    }
    const orders = await this.orderModel.find(match).exec();
    
    const dailyRevenue = {};
    orders.forEach(o => {
      const date = (o as any).createdAt?.toISOString?.()?.split('T')?.[0] || new Date().toISOString().split('T')[0];
      dailyRevenue[date] = (dailyRevenue[date] || 0) + o.totalAmount;
    });

    return {
      dailyRevenue: Object.keys(dailyRevenue).map(k => ({ date: k, revenue: dailyRevenue[k] })),
      topProducts: [], // mocked for now
      topCategories: []
    };
  }

  async getInventory() {
    return this.productModel.find({}, 'name sku category basePrice stock isActive').exec();
  }

  async getUsers(page: number = 1, limit: number = 10, search?: string) {
    const query: any = {};
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }
    const skip = (page - 1) * limit;
    const [users, total] = await Promise.all([
      this.userModel.find(query).skip(skip).limit(limit).exec(),
      this.userModel.countDocuments(query)
    ]);
    return {
      users,
      total,
      page,
      pages: Math.ceil(total / limit)
    };
  }

  async updateUserRole(id: string, role: string) {
    return this.userModel.findByIdAndUpdate(id, { role }, { new: true }).exec();
  }

  async updateUserStatus(id: string, isActive: boolean) {
    return this.userModel.findByIdAndUpdate(id, { isActive }, { new: true }).exec();
  }
}
