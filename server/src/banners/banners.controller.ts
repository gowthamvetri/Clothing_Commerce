import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { BannersService } from './banners.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { AdminGuard } from '../common/guards/admin.guard';

@Controller('api/banners')
export class BannersController {
  constructor(private readonly svc: BannersService) {}

  @Get() getActive() { return this.svc.getActive(); }

  @UseGuards(JwtAuthGuard, AdminGuard) @Get('admin') findAll() { return this.svc.findAll(); }
  @UseGuards(JwtAuthGuard, AdminGuard) @Post('admin') create(@Body() data: any) { return this.svc.create(data); }
  @UseGuards(JwtAuthGuard, AdminGuard) @Patch('admin/:id') update(@Param('id') id: string, @Body() data: any) { return this.svc.update(id, data); }
  @UseGuards(JwtAuthGuard, AdminGuard) @Delete('admin/:id') remove(@Param('id') id: string) { return this.svc.remove(id); }
}
