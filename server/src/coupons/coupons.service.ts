import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Coupon } from './schemas/coupon.schema';

@Injectable()
export class CouponsService {
  constructor(@InjectModel(Coupon.name) private model: Model<Coupon>) {}

  async validate(code: string, amount: number) {
    const c = await this.model.findOne({ code, isActive: true }).exec();
    if (!c) throw new BadRequestException('Invalid coupon');
    if (c.expiresAt && c.expiresAt < new Date()) throw new BadRequestException('Coupon expired');
    if (c.maxUses > 0 && c.usedCount >= c.maxUses) throw new BadRequestException('Coupon limit reached');
    if (c.minOrderAmount > amount) throw new BadRequestException(`Minimum order amount is ${c.minOrderAmount}`);
    return c;
  }
  
  async findAll() { return this.model.find().exec(); }
  async findOne(id: string) { return this.model.findById(id).exec(); }
  async create(data: any) { return new this.model(data).save(); }
  async update(id: string, data: any) { return this.model.findByIdAndUpdate(id, data, { new: true }).exec(); }
  async remove(id: string) { return this.model.findByIdAndDelete(id).exec(); }
}
