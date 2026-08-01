import { Controller, Get, Query, Param, Patch, Body, UseGuards } from '@nestjs/common';
import { AdminService } from './admin.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { AdminGuard } from '../common/guards/admin.guard';

@UseGuards(JwtAuthGuard, AdminGuard)
@Controller('api/admin')
export class AdminController {
  constructor(private readonly svc: AdminService) {}

  @Get('dashboard') getDashboard() { return this.svc.getDashboardStats(); }
  @Get('reports') getReports(@Query('startDate') start: string, @Query('endDate') end: string) { return this.svc.getReports(start, end); }
  @Get('inventory') getInventory() { return this.svc.getInventory(); }

  @Get('users')
  async getUsers(
    @Query('page') page: string,
    @Query('limit') limit: string,
    @Query('search') search: string
  ) {
    return this.svc.getUsers(page ? parseInt(page, 10) : 1, limit ? parseInt(limit, 10) : 10, search);
  }

  @Patch('users/:id/role')
  async updateUserRole(@Param('id') id: string, @Body('role') role: string) {
    return this.svc.updateUserRole(id, role);
  }

  @Patch('users/:id/status')
  async updateUserStatus(@Param('id') id: string, @Body('isActive') isActive: boolean) {
    return this.svc.updateUserStatus(id, isActive);
  }
}
