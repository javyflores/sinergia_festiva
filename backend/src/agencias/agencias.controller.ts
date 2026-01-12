import { Controller, Get, Param, UseGuards, Request } from '@nestjs/common'; // Importa UseGuards
import { AgenciasService } from './agencias.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'; // Importa el Guard

@Controller('agencias')
@UseGuards(JwtAuthGuard) // <--- Esto protege TODAS las rutas de este controlador
export class AgenciasController {
  constructor(private readonly agenciasService: AgenciasService) {}

  @Get()
  findAll() {
    return this.agenciasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.agenciasService.findOne(id);
  }

  @Get('perfil/mio')
  getProfile(@Request() req) {
    // Aquí verás el id_agencia y el userId que guardamos en la estrategia JWT
    return req.user; 
  }
}