import { Controller, Post, Body } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import * as bcrypt from 'bcrypt';
import { InjectRepository } from '@nestjs/typeorm';
import { Usuario } from './entities/usuario.entity';
import { Repository } from 'typeorm';

@Controller('usuarios')
export class UsuariosController {
  constructor(
    @InjectRepository(Usuario)
    private repo: Repository<Usuario>
  ) {}

  @Post('seed-admin')
  async createAdmin() {
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash('admin1234', salt);
    
    // IMPORTANTE: Usa un UUID de agencia y rol que ya existan en tu DB
    // Puedes verlos haciendo: SELECT id FROM agencias; y SELECT id FROM roles;
    const admin = this.repo.create({
      nombre: 'Admin',
      apellido: 'SFC',
      correo_electronico: 'admin@sfc.com',
      hash_contrasena: hash,
      id_agencia: 'c724fb02-d96f-4741-ba84-ce99546cc7ed',
      id_rol: 'd98fb64e-6138-4d22-8679-39ab9368b988',
      estado: 'activo'
    });

    return await this.repo.save(admin);
  }
}