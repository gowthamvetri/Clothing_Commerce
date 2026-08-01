import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { AdminGuard } from '../common/guards/admin.guard';

@Controller('api/categories')
export class CategoriesController {
  constructor(private readonly svc: CategoriesService) {}

  @Get() findAll() { return this.svc.findAll(); }
  @Get(':id') findOne(@Param('id') id: string) { return this.svc.findOne(id); }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @Post() create(@Body() data: any) { return this.svc.create(data); }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @Patch(':id') update(@Param('id') id: string, @Body() data: any) { return this.svc.update(id, data); }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @Delete(':id') remove(@Param('id') id: string) { return this.svc.remove(id); }
}
