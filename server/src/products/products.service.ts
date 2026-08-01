import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product } from './schemas/product.schema';

@Injectable()
export class ProductsService {
  constructor(@InjectModel(Product.name) private productModel: Model<Product>) {}

  async findAll(query: any) {
    const { category, search, sort, page = 1, limit = 10 } = query;
    const filter: any = {};
    if (category) filter.category = { $regex: new RegExp(`^${category}$`, 'i') };
    if (search) filter.name = { $regex: search, $options: 'i' };
    
    const reqQuery = this.productModel.find(filter);
    if (sort) reqQuery.sort(sort);
    
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      reqQuery.skip(skip).limit(Number(limit)).exec(),
      this.productModel.countDocuments(filter)
    ]);
    
    return { 
      products: data, 
      totalProducts: total, 
      totalPages: Math.ceil(total / Number(limit)),
      page: Number(page), 
      limit: Number(limit) 
    };
  }

  async findOne(id: string) {
    const prod = await this.productModel.findById(id).exec();
    if (!prod) throw new NotFoundException('Product not found');
    return prod;
  }

  async create(data: any) {
    const prod = new this.productModel(data);
    return prod.save();
  }

  async update(id: string, data: any) {
    const prod = await this.productModel.findByIdAndUpdate(id, data, { new: true }).exec();
    if (!prod) throw new NotFoundException('Product not found');
    return prod;
  }

  async remove(id: string) {
    const prod = await this.productModel.findByIdAndDelete(id).exec();
    if (!prod) throw new NotFoundException('Product not found');
    return prod;
  }
}
