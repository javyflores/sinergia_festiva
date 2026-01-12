import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Agencia } from './agencia.entity';

@Injectable()
export class AgenciasService {
  constructor(
    @InjectRepository(Agencia)
    private agenciasRepository: Repository<Agencia>,
  ) {}

  findAll(): Promise<Agencia[]> {
    return this.agenciasRepository.find();
  }

  // Agregamos el "| null" o mejor aún, manejamos la excepción
  async findOne(id: string): Promise<Agencia> {
    const agencia = await this.agenciasRepository.findOne({ where: { id } });
    
    if (!agencia) {
      throw new NotFoundException(`La agencia con ID ${id} no existe`);
    }
    
    return agencia;
  }
}