import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true })
export class Wishlist extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true }) userId: string;
  @Prop([{
    productId: String,
    fabricId: String,
    type: { type: String, enum: ['product', 'fabric'] },
    addedAt: { type: Date, default: Date.now }
  }]) items: any[];
}
export const WishlistSchema = SchemaFactory.createForClass(Wishlist);
