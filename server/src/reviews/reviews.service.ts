import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Review } from './schemas/review.schema';

@Injectable()
export class ReviewsService {
  constructor(@InjectModel(Review.name) private model: Model<Review>) {}

  async findApproved(productId?: string) {
    const filter = { status: 'approved' };
    if (productId) (filter as any).productId = productId;
    return this.model.find(filter).populate('userId', 'name avatar').exec();
  }
  
  async findAll() { return this.model.find().populate('userId', 'name').exec(); }
  
  async create(userId: string, data: any) {
    return new this.model({ ...data, userId }).save();
  }
  
  async update(id: string, userId: string, data: any) {
    return this.model.findOneAndUpdate({ _id: id, userId }, data, { new: true }).exec();
  }
  
  async remove(id: string) { return this.model.findByIdAndDelete(id).exec(); }
  
  async updateStatus(id: string, status: string) {
    return this.model.findByIdAndUpdate(id, { status }, { new: true }).exec();
  }
}
