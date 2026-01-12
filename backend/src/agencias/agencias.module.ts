import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AgenciasService } from './agencias.service';
import { AgenciasController } from './agencias.controller';
import { Agencia } from './agencia.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Agencia])],
  providers: [AgenciasService],
  controllers: [AgenciasController],
})
export class AgenciasModule {}