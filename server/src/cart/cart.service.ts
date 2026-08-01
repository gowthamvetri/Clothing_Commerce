import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Cart } from './schemas/cart.schema';

@Injectable()
export class CartService {
  constructor(@InjectModel(Cart.name) private model: Model<Cart>) {}

  async getCart(userId: string) {
    let cart = await this.model.findOne({ userId }).exec();
    if (!cart) cart = await new this.model({ userId, items: [] }).save();
    return cart;
  }

  async addItem(userId: string, item: any) {
    const cart = await this.getCart(userId);
    cart.items.push(item);
    return cart.save();
  }

  async updateItem(userId: string, itemId: string, qty: number) {
    const cart = await this.getCart(userId);
    const item = cart.items.find(i => (i as any)._id.toString() === itemId);
    if (item) { item.qty = qty; return cart.save(); }
    return cart;
  }

  async removeItem(userId: string, itemId: string) {
    const cart = await this.getCart(userId);
    cart.items = cart.items.filter(i => (i as any)._id.toString() !== itemId);
    return cart.save();
  }
}
