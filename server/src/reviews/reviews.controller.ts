import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards, Request } from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { AdminGuard } from '../common/guards/admin.guard';

@Controller('api/reviews')
export class ReviewsController {
  constructor(private readonly svc: ReviewsService) {}

  @Get() findApproved(@Query('productId') productId?: string) { return this.svc.findApproved(productId); }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @Get('admin') findAll() { return this.svc.findAll(); }

  @UseGuards(JwtAuthGuard)
  @Post() create(@Request() req, @Body() data: any) { return this.svc.create(req.user.id, data); }

  @UseGuards(JwtAuthGuard)
  @Patch(':id') update(@Request() req, @Param('id') id: string, @Body() data: any) { return this.svc.update(id, req.user.id, data); }

  @UseGuards(JwtAuthGuard)
  @Delete(':id') remove(@Param('id') id: string) { return this.svc.remove(id); }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @Patch(':id/status') updateStatus(@Param('id') id: string, @Body('status') status: string) { return this.svc.updateStatus(id, status); }
}
