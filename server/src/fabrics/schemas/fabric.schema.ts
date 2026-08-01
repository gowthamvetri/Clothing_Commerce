import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Fabric extends Document {
  @Prop({ required: true }) name: string;
  @Prop({ required: true, unique: true }) sku: string;
  @Prop() author: string;
  @Prop() category: string;
  @Prop() image: string;
  @Prop({ required: true }) price: number;
  @Prop({ default: 0 }) likes: number;
  @Prop([{ id: String, name: String, baseCost: Number }]) fabricTypes: any[];
  @Prop({ default: true }) isActive: boolean;
}
export const FabricSchema = SchemaFactory.createForClass(Fabric);
