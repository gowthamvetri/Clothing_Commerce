import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Banner } from './schemas/banner.schema';

@Injectable()
export class BannersService {
  constructor(@InjectModel(Banner.name) private model: Model<Banner>) {}
  async getActive() { return this.model.find({ isActive: true }).sort({ sortOrder: 1 }).exec(); }
  async findAll() { return this.model.find().sort({ sortOrder: 1 }).exec(); }
  async create(data: any) { return new this.model(data).save(); }
  async update(id: string, data: any) { return this.model.findByIdAndUpdate(id, data, { new: true }).exec(); }
  async remove(id: string) { return this.model.findByIdAndDelete(id).exec(); }
}
