import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Notification } from './schemas/notification.schema';

@Injectable()
export class NotificationsService {
  constructor(@InjectModel(Notification.name) private model: Model<Notification>) {}
  async findByUser(userId: string) { return this.model.find({ userId }).sort({ createdAt: -1 }).exec(); }
  async markAsRead(id: string, userId: string) { return this.model.findOneAndUpdate({ _id: id, userId }, { isRead: true }, { new: true }).exec(); }
  async markAllAsRead(userId: string) { return this.model.updateMany({ userId, isRead: false }, { isRead: true }).exec(); }
}
