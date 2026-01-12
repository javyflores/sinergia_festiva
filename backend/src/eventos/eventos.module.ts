import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EventosService } from './eventos.service';
import { EventosController } from './eventos.controller';
import { Evento } from './entities/evento.entity';
import { ServicioEvento } from './entities/servicio-evento.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Evento, ServicioEvento])],
  controllers: [EventosController],
  providers: [EventosService],
})
export class EventosModule {}