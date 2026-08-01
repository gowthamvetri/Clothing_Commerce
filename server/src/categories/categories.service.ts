import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Category } from './schemas/category.schema';

@Injectable()
export class CategoriesService {
  constructor(@InjectModel(Category.name) private model: Model<Category>) {}
  async findAll() { return this.model.find().sort({ sortOrder: 1 }).exec(); }
  async findOne(id: string) { return this.model.findById(id).exec(); }
  async create(data: any) { return new this.model(data).save(); }
  async update(id: string, data: any) { return this.model.findByIdAndUpdate(id, data, { new: true }).exec(); }
  async remove(id: string) { return this.model.findByIdAndDelete(id).exec(); }
}
