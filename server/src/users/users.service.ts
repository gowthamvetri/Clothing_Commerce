import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}
  async findByEmail(email: string): Promise<User | null> {
    return this.userModel.findOne({ email }).exec();
  }
  async findById(id: string): Promise<User | null> {
    return this.userModel.findById(id).exec();
  }
  async create(userData: any): Promise<User> {
    const user = new this.userModel(userData);
    return user.save();
  }
  async update(id: string, updateData: any): Promise<User | null> {
    return this.userModel.findByIdAndUpdate(id, updateData, { new: true }).exec();
  }

  async getAddresses(userId: string) {
    const user = await this.userModel.findById(userId).exec();
    return user?.addresses || [];
  }

  async addAddress(userId: string, addressData: any) {
    const user = await this.userModel.findById(userId).exec();
    if (!user) return null;
    
    if (addressData.isDefault && user.addresses.length > 0) {
      user.addresses.forEach((addr: any) => addr.isDefault = false);
    } else if (user.addresses.length === 0) {
      addressData.isDefault = true;
    }
    
    user.addresses.push(addressData);
    await user.save();
    return user.addresses[user.addresses.length - 1];
  }

  async updateAddress(userId: string, addressId: string, addressData: any) {
    const user = await this.userModel.findById(userId).exec();
    if (!user) return null;
    
    const address = user.addresses.find((a: any) => a._id.toString() === addressId);
    if (!address) return null;

    if (addressData.isDefault) {
      user.addresses.forEach((addr: any) => addr.isDefault = false);
    }
    
    Object.assign(address, addressData);
    await user.save();
    return address;
  }

  async deleteAddress(userId: string, addressId: string) {
    return this.userModel.findByIdAndUpdate(
      userId,
      { $pull: { addresses: { _id: addressId } } },
      { new: true }
    ).exec();
  }

  async setDefaultAddress(userId: string, addressId: string) {
    const user = await this.userModel.findById(userId).exec();
    if (!user) return null;
    
    const address = user.addresses.find((a: any) => a._id.toString() === addressId);
    if (!address) return null;
    
    user.addresses.forEach((addr: any) => addr.isDefault = false);
    address.isDefault = true;
    
    await user.save();
    return address;
  }
}
