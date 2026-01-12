import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReportesService } from './reportes.service';
import { ReportesController } from './reportes.controller';
import { Evento } from '../eventos/entities/evento.entity';
import { Pago } from '../pagos/entities/pago.entity';
import { ServicioEvento } from '../eventos/entities/servicio-evento.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Evento, Pago, ServicioEvento])
  ],
  controllers: [ReportesController],
  providers: [ReportesService],
})
export class ReportesModule {}