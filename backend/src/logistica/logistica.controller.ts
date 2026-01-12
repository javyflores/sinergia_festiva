import { Controller, Get, Post, Patch, Body, Param, UseGuards, Request } from '@nestjs/common';
import { LogisticaService } from './logistica.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('logistica')
@UseGuards(JwtAuthGuard)
export class LogisticaController {
  constructor(private readonly logisticaService: LogisticaService) {}

  @Post()
  create(@Body() body: any, @Request() req) {
    return this.logisticaService.create(body, req.user.agenciaId);
  }

  @Get()
  findAll(@Request() req) {
    return this.logisticaService.findAll(req.user.agenciaId);
  }

  @Patch(':id/estado')
  updateStatus(@Param('id') id: string, @Body('estado') estado: string, @Request() req) {
    return this.logisticaService.updateStatus(id, estado, req.user.agenciaId);
  }
}