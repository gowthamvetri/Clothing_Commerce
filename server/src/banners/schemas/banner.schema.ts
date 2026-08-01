import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Banner extends Document {
  @Prop({ required: true }) title: string;
  @Prop({ required: true }) image: string;
  @Prop() link: string;
  @Prop({ enum: ['hero', 'sidebar', 'footer'], default: 'hero' }) position: string;
  @Prop({ default: 0 }) sortOrder: number;
  @Prop({ default: true }) isActive: boolean;
}
export const BannerSchema = SchemaFactory.createForClass(Banner);
