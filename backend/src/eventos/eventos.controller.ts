import { Controller, Get, Post, Body, UseGuards, Request } from '@nestjs/common';
import { EventosService } from './eventos.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('eventos')
@UseGuards(JwtAuthGuard)
export class EventosController {
  constructor(private readonly eventosService: EventosService) {}

  @Post()
  create(@Body() body: any, @Request() req) {
    return this.eventosService.create(body, req.user.agenciaId);
  }

  @Get()
  findAll(@Request() req) {
    return this.eventosService.findAll(req.user.agenciaId);
  }
}