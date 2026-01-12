import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Transporte } from './entities/transporte.entity';

@Injectable()
export class LogisticaService {
  constructor(
    @InjectRepository(Transporte)
    private readonly repo: Repository<Transporte>,
  ) {}

  // Crear orden de transporte para un evento
  create(data: Partial<Transporte>, idAgencia: string) {
    const solicitud = this.repo.create({ ...data, id_agencia: idAgencia });
    return this.repo.save(solicitud);
  }

  // Ver todas las rutas de la agencia
  findAll(idAgencia: string) {
    return this.repo.find({
      where: { id_agencia: idAgencia },
      relations: ['evento', 'transportista'],
      order: { createdAt: 'DESC' }
    });
  }

  // Actualizar estado del viaje (Para que el transportista marque "En Ruta")
  async updateStatus(id: string, estado: string, idAgencia: string) {
    const transporte = await this.repo.findOne({ where: { id, id_agencia: idAgencia } });
    if (!transporte) throw new NotFoundException('Ruta no encontrada');
    
    transporte.estado = estado;
    return this.repo.save(transporte);
  }
}