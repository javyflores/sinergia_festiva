import { Controller, Get, Post, Body, Param, UseGuards, Request } from '@nestjs/common';
import { PagosService } from './pagos.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('pagos')
@UseGuards(JwtAuthGuard)
export class PagosController {
  constructor(private readonly pagosService: PagosService) {}

  @Post()
  create(@Body() body: any, @Request() req) {
    return this.pagosService.create(body, req.user.agenciaId);
  }

  @Get('evento/:id')
  findByEvento(@Param('id') idEvento: string, @Request() req) {
    return this.pagosService.findByEvento(idEvento, req.user.agenciaId);
  }
}