import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { FabricsService } from './fabrics.service';
import { FabricsController } from './fabrics.controller';
import { Fabric, FabricSchema } from './schemas/fabric.schema';

@Module({
  imports: [MongooseModule.forFeature([{ name: Fabric.name, schema: FabricSchema }])],
  controllers: [FabricsController],
  providers: [FabricsService],
  exports: [FabricsService]
})
export class FabricsModule {}
