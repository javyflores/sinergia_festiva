import { Controller, Get, Post, Body, UseGuards, Request } from '@nestjs/common';
import { ServiciosService } from './servicios.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('servicios')
@UseGuards(JwtAuthGuard)
export class ServiciosController {
  constructor(private readonly serviciosService: ServiciosService) {}

  @Post()
  create(@Body() body: any, @Request() req) {
    // El id_agencia viene del Token (JwtStrategy)
    return this.serviciosService.create(body, req.user.agenciaId);
  }

  @Get()
  findAll(@Request() req) {
    return this.serviciosService.findAll(req.user.agenciaId);
  }

  @Get('red')
  findRed() {
    return this.serviciosService.findRedFestiva();
  }
}