import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { CartService } from './cart.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('api/cart')
export class CartController {
  constructor(private readonly svc: CartService) {}

  @Get() getCart(@Request() req) { return this.svc.getCart(req.user.id); }
  @Post('items') addItem(@Request() req, @Body() data: any) { return this.svc.addItem(req.user.id, data); }
  @Patch('items/:itemId') updateItem(@Request() req, @Param('itemId') itemId: string, @Body('qty') qty: number) { return this.svc.updateItem(req.user.id, itemId, qty); }
  @Delete('items/:itemId') removeItem(@Request() req, @Param('itemId') itemId: string) { return this.svc.removeItem(req.user.id, itemId); }
}
