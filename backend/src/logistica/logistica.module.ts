import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LogisticaService } from './logistica.service';
import { LogisticaController } from './logistica.controller';
import { Transporte } from './entities/transporte.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Transporte])],
  controllers: [LogisticaController],
  providers: [LogisticaService],
})
export class LogisticaModule {}