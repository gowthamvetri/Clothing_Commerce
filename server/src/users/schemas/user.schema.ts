import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Address extends Document {
  @Prop({ required: true }) fullName: string;
  @Prop({ required: true }) phone: string;
  @Prop({ required: true }) addressLine1: string;
  @Prop() addressLine2?: string;
  @Prop({ required: true }) city: string;
  @Prop({ required: true }) state: string;
  @Prop({ required: true }) pincode: string;
  @Prop({ default: 'India' }) country: string;
  @Prop({ default: false }) isDefault: boolean;
}
export const AddressSchema = SchemaFactory.createForClass(Address);

@Schema({ timestamps: true })
export class User extends Document {
  @Prop({ required: true }) name: string;
  @Prop({ required: true, unique: true }) email: string;
  @Prop({ required: true }) password: string;
  @Prop() phone?: string;
  @Prop({ enum: ['user', 'admin', 'moderator'], default: 'user' }) role: string;
  @Prop() avatar?: string;
  @Prop({ default: true }) isActive: boolean;
  @Prop({ type: [AddressSchema], default: [] }) addresses: Address[];
}
export const UserSchema = SchemaFactory.createForClass(User);
