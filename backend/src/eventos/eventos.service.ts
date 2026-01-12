import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Evento } from './entities/evento.entity';

@Injectable()
export class EventosService {
  constructor(
    @InjectRepository(Evento)
    private readonly repo: Repository<Evento>,
  ) {}

  async create(data: any, idAgencia: string) {
    const nuevoEvento = this.repo.create({
      ...data,
      id_agencia: idAgencia,
      detalles: data.servicios // Mapea los servicios enviados en el body
    });
    return this.repo.save(nuevoEvento);
  }

  findAll(idAgencia: string) {
    return this.repo.find({
      where: { id_agencia: idAgencia },
      relations: ['detalles', 'detalles.servicio'],
      order: { fecha_evento: 'ASC' }
    });
  }
}