import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Pago } from './entities/pago.entity';

@Injectable()
export class PagosService {
  constructor(
    @InjectRepository(Pago)
    private readonly repo: Repository<Pago>,
  ) {}

  // Registrar un nuevo abono
  async create(data: Partial<Pago>, idAgencia: string) {
    const pago = this.repo.create({ ...data, id_agencia: idAgencia });
    return this.repo.save(pago);
  }

  // Ver historial de pagos de un evento específico
  findByEvento(idEvento: string, idAgencia: string) {
    return this.repo.find({
      where: { id_evento: idEvento, id_agencia: idAgencia },
      order: { fecha_pago: 'DESC' }
    });
  }
}