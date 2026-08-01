import { Controller, Get, Post, Body, Patch, Param, UseGuards, Request } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { AdminGuard } from '../common/guards/admin.guard';

@UseGuards(JwtAuthGuard)
@Controller('api/orders')
export class OrdersController {
  constructor(private readonly svc: OrdersService) {}

  @Post() create(@Request() req, @Body() data: any) {
    return this.svc.create(req.user.id, data);
  }

  @Get() findAll(@Request() req) {
    if (req.user.role === 'admin') return this.svc.findAll();
    return this.svc.findByUser(req.user.id);
  }

  @Get(':id') findOne(@Param('id') id: string) {
    return this.svc.findOne(id);
  }

  @UseGuards(AdminGuard)
  @Patch(':id/status') updateStatus(@Param('id') id: string, @Body('status') status: string) {
    return this.svc.updateStatus(id, status);
  }
}
