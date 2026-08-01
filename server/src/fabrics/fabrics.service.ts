import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Fabric } from './schemas/fabric.schema';

@Injectable()
export class FabricsService {
  constructor(@InjectModel(Fabric.name) private fabricModel: Model<Fabric>) {}

  async findAll(query: any) {
    const { category, search, page = 1, limit = 10 } = query;
    const filter: any = {};
    if (category) filter.category = category;
    if (search) filter.name = { $regex: search, $options: 'i' };
    
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      this.fabricModel.find(filter).skip(skip).limit(Number(limit)).exec(),
      this.fabricModel.countDocuments(filter)
    ]);
    return { data, total, page: Number(page), limit: Number(limit) };
  }

  async findOne(id: string) {
    return this.fabricModel.findById(id).exec();
  }

  async getCategories() {
    return this.fabricModel.distinct('category').exec();
  }

  async create(data: any) {
    return new this.fabricModel(data).save();
  }

  async update(id: string, data: any) {
    return this.fabricModel.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  async remove(id: string) {
    return this.fabricModel.findByIdAndDelete(id).exec();
  }
}
