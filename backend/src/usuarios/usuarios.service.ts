import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from './entities/usuario.entity';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private usuariosRepository: Repository<Usuario>,
  ) {}

  // Este método es para el Login
  async findByEmailWithPassword(email: string): Promise<Usuario | null> {
    return this.usuariosRepository.createQueryBuilder('usuario')
      .addSelect('usuario.hash_contrasena')
      .where('usuario.correo_electronico = :email', { email })
      .getOne();
  }

  async findOne(id: string): Promise<Usuario | null> {
    return this.usuariosRepository.findOne({ 
      where: { id },
      relations: ['agencia', 'rol'] 
    });
  }
}