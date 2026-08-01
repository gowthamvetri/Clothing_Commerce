import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true })
export class Order extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true }) userId: string;
  @Prop([{
    productId: String,
    fabricId: String,
    type: { type: String, enum: ['product', 'fabric'] },
    name: String,
    image: String,
    qty: Number,
    price: Number,
    options: MongooseSchema.Types.Mixed
  }]) items: any[];
  @Prop({ type: MongooseSchema.Types.Mixed }) shippingAddress: any;
  @Prop({ enum: ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'], default: 'pending' }) status: string;
  @Prop({ required: true }) totalAmount: number;
  @Prop() couponCode: string;
  @Prop({ default: 0 }) discount: number;
  @Prop() paymentMethod: string;
  @Prop({ enum: ['pending', 'paid', 'failed'], default: 'pending' }) paymentStatus: string;
}
export const OrderSchema = SchemaFactory.createForClass(Order);
