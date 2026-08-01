import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Product extends Document {
  @Prop({ required: true }) name: string;
  @Prop({ required: true, unique: true }) sku: string;
  @Prop() description: string;
  @Prop() category: string;
  @Prop({ required: true }) basePrice: number;
  @Prop() salePrice?: number;
  @Prop({ default: 0 }) stock: number;
  @Prop([String]) images: string[];
  @Prop([String]) colors: string[];
  @Prop([String]) sizes: string[];
  @Prop({ default: 0 }) rating: number;
  @Prop({ default: 0 }) reviewCount: number;
  @Prop({ default: true }) isActive: boolean;
}
export const ProductSchema = SchemaFactory.createForClass(Product);
