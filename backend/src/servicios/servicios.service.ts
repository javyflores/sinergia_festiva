import { Injectable, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Servicio } from './entities/servicio.entity';

@Injectable()
export class ServiciosService {
  constructor(
    @InjectRepository(Servicio)
    private readonly repo: Repository<Servicio>,
  ) {}

  // Crear un servicio amarrado a la agencia del usuario logueado
  create(data: Partial<Servicio>, idAgencia: string) {
    const nuevo = this.repo.create({ ...data, id_agencia: idAgencia });
    return this.repo.save(nuevo);
  }

  // Listar solo los servicios de MI agencia
  findAll(idAgencia: string) {
    return this.repo.find({ where: { id_agencia: idAgencia, esta_activo: true } });
  }

  // Ver los servicios que OTROS han compartido en la red SFC
  findRedFestiva() {
    return this.repo.find({ where: { es_compartido_red: true, esta_activo: true }, relations: ['agencia'] });
  }
}