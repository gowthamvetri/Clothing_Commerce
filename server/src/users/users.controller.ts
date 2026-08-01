import { Controller, Get, Post, Patch, Delete, Body, Param, Req, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('api/users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('addresses')
  async getAddresses(@Req() req) {
    const userId = req.user.userId || req.user._id || req.user.id;
    return this.usersService.getAddresses(userId);
  }

  @Post('addresses')
  async addAddress(@Req() req, @Body() body: any) {
    const userId = req.user.userId || req.user._id || req.user.id;
    return this.usersService.addAddress(userId, body);
  }

  @Patch('addresses/:id')
  async updateAddress(@Req() req, @Param('id') addressId: string, @Body() body: any) {
    const userId = req.user.userId || req.user._id || req.user.id;
    return this.usersService.updateAddress(userId, addressId, body);
  }

  @Delete('addresses/:id')
  async deleteAddress(@Req() req, @Param('id') addressId: string) {
    const userId = req.user.userId || req.user._id || req.user.id;
    return this.usersService.deleteAddress(userId, addressId);
  }

  @Patch('addresses/:id/default')
  async setDefaultAddress(@Req() req, @Param('id') addressId: string) {
    const userId = req.user.userId || req.user._id || req.user.id;
    return this.usersService.setDefaultAddress(userId, addressId);
  }
}
