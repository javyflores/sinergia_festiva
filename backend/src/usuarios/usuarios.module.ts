import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuariosService } from './usuarios.service';
import { UsuariosController } from './usuarios.controller';
import { Usuario } from './entities/usuario.entity';
import { RolesModule } from '../roles/roles.module';
import { AgenciasModule } from '../agencias/agencias.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Usuario]),
    RolesModule, // Agregado
    AgenciasModule // Agregado
  ],
  controllers: [UsuariosController],
  providers: [UsuariosService],
  exports: [UsuariosService]
})
export class UsuariosModule {}