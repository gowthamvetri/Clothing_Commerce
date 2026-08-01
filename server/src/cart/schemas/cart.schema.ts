import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true })
export class Cart extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true }) userId: string;
  @Prop([{
    productId: String,
    fabricId: String,
    type: { type: String, enum: ['product', 'fabric'] },
    qty: Number,
    options: MongooseSchema.Types.Mixed
  }]) items: any[];
}
export const CartSchema = SchemaFactory.createForClass(Cart);
