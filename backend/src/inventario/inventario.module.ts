import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InventarioService } from './inventario.service';
import { InventarioController } from './inventario.controller';
import { InventarioUnidad } from './entities/inventario.entity';

@Module({
  imports: [TypeOrmModule.forFeature([InventarioUnidad])],
  controllers: [InventarioController],
  providers: [InventarioService],
})
export class InventarioModule {}