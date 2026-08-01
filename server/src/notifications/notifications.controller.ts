import { Controller, Get, Patch, Param, UseGuards, Request } from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('api/notifications')
export class NotificationsController {
  constructor(private readonly svc: NotificationsService) {}
  @Get() findByUser(@Request() req) { return this.svc.findByUser(req.user.id); }
  @Patch('read-all') markAllAsRead(@Request() req) { return this.svc.markAllAsRead(req.user.id); }
  @Patch(':id/read') markAsRead(@Request() req, @Param('id') id: string) { return this.svc.markAsRead(id, req.user.id); }
}
