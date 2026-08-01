import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Wishlist } from './schemas/wishlist.schema';

@Injectable()
export class WishlistService {
  constructor(@InjectModel(Wishlist.name) private model: Model<Wishlist>) {}

  async getWishlist(userId: string) {
    let w = await this.model.findOne({ userId }).exec();
    if (!w) w = await new this.model({ userId, items: [] }).save();
    return w;
  }

  async addItem(userId: string, item: any) {
    const w = await this.getWishlist(userId);
    w.items.push(item);
    return w.save();
  }

  async removeItem(userId: string, itemId: string) {
    const w = await this.getWishlist(userId);
    w.items = w.items.filter(i => (i as any)._id.toString() !== itemId);
    return w.save();
  }
}
