import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SeedService } from './seed.service';
import { User, UserSchema } from '../users/schemas/user.schema';
import { Category, CategorySchema } from '../categories/schemas/category.schema';
import { Product, ProductSchema } from '../products/schemas/product.schema';
import { Fabric, FabricSchema } from '../fabrics/schemas/fabric.schema';
import { Coupon, CouponSchema } from '../coupons/schemas/coupon.schema';
import { Banner, BannerSchema } from '../banners/schemas/banner.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema }, { name: Category.name, schema: CategorySchema },
      { name: Product.name, schema: ProductSchema }, { name: Fabric.name, schema: FabricSchema },
      { name: Coupon.name, schema: CouponSchema }, { name: Banner.name, schema: BannerSchema }
    ])
  ],
  providers: [SeedService],
})
export class SeedModule {}
