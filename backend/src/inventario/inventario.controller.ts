import { Controller, Get, Post, Patch, Body, Param, UseGuards, Request } from '@nestjs/common';
import { InventarioService } from './inventario.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('inventario')
@UseGuards(JwtAuthGuard)
export class InventarioController {
  constructor(private readonly inventarioService: InventarioService) {}

  @Post()
  create(@Body() body: any, @Request() req) {
    return this.inventarioService.create(body, req.user.agenciaId);
  }

  @Get()
  findAll(@Request() req) {
    return this.inventarioService.findAll(req.user.agenciaId);
  }

  @Patch(':id/estado')
  updateEstado(@Param('id') id: string, @Body('estado') estado: string, @Request() req) {
    return this.inventarioService.updateEstado(id, estado, req.user.agenciaId);
  }
}