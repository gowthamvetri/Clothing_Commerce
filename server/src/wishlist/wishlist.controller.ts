import { Controller, Get, Post, Body, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { WishlistService } from './wishlist.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('api/wishlist')
export class WishlistController {
  constructor(private readonly svc: WishlistService) {}

  @Get() getWishlist(@Request() req) { return this.svc.getWishlist(req.user.id); }
  @Post() addItem(@Request() req, @Body() data: any) { return this.svc.addItem(req.user.id, data); }
  @Delete(':itemId') removeItem(@Request() req, @Param('itemId') itemId: string) { return this.svc.removeItem(req.user.id, itemId); }
}
