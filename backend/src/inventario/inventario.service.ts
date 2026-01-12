import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InventarioUnidad } from './entities/inventario.entity';

@Injectable()
export class InventarioService {
  constructor(
    @InjectRepository(InventarioUnidad)
    private readonly repo: Repository<InventarioUnidad>,
  ) {}

  // Registrar una unidad física nueva
  create(data: Partial<InventarioUnidad>, idAgencia: string) {
    const unidad = this.repo.create({ ...data, id_agencia: idAgencia });
    return this.repo.save(unidad);
  }

  // Ver todo el inventario de la agencia
  findAll(idAgencia: string) {
    return this.repo.find({
      where: { id_agencia: idAgencia },
      relations: ['servicio'], // Para saber a qué servicio pertenece cada unidad
    });
  }

  // Actualizar estado (ej. pasar a mantenimiento)
  async updateEstado(id: string, estado: string, idAgencia: string) {
    await this.repo.update({ id, id_agencia: idAgencia }, { estado });
    return this.repo.findOne({ where: { id } });
  }
}