import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards } from '@nestjs/common';
import { FabricsService } from './fabrics.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { AdminGuard } from '../common/guards/admin.guard';

@Controller('api/fabrics')
export class FabricsController {
  constructor(private readonly fabricsService: FabricsService) {}

  @Get('categories')
  getCategories() {
    return this.fabricsService.getCategories();
  }

  @Get()
  findAll(@Query() query) {
    return this.fabricsService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.fabricsService.findOne(id);
  }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @Post()
  create(@Body() data: any) {
    return this.fabricsService.create(data);
  }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @Patch(':id')
  update(@Param('id') id: string, @Body() data: any) {
    return this.fabricsService.update(id, data);
  }

  @UseGuards(JwtAuthGuard, AdminGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.fabricsService.remove(id);
  }
}
