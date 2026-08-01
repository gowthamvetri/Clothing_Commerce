import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order } from './schemas/order.schema';

@Injectable()
export class OrdersService {
  constructor(@InjectModel(Order.name) private model: Model<Order>) {}
  
  async create(userId: string, data: any) {
    return new this.model({ ...data, userId }).save();
  }
  
  async findByUser(userId: string) {
    return this.model.find({ userId }).sort({ createdAt: -1 }).exec();
  }
  
  async findAll() {
    return this.model.find().populate('userId', 'name email').sort({ createdAt: -1 }).exec();
  }
  
  async findOne(id: string) {
    return this.model.findById(id).populate('userId', 'name email').exec();
  }
  
  async updateStatus(id: string, status: string) {
    return this.model.findByIdAndUpdate(id, { status }, { new: true }).exec();
  }
}
