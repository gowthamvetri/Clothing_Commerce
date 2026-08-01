import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true })
export class Review extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true }) userId: string;
  @Prop() productId?: string;
  @Prop() fabricId?: string;
  @Prop({ required: true, min: 1, max: 5 }) rating: number;
  @Prop({ required: true }) title: string;
  @Prop({ required: true }) comment: string;
  @Prop({ enum: ['pending', 'approved', 'rejected'], default: 'pending' }) status: string;
}
export const ReviewSchema = SchemaFactory.createForClass(Review);
