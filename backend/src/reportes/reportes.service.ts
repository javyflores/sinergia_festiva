import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Evento } from '../eventos/entities/evento.entity';
import { Pago } from '../pagos/entities/pago.entity';
import { ServicioEvento } from '../eventos/entities/servicio-evento.entity';

@Injectable()
export class ReportesService {
  constructor(
    @InjectRepository(Evento) private readonly eventoRepo: Repository<Evento>,
    @InjectRepository(Pago) private readonly pagoRepo: Repository<Pago>,
    @InjectRepository(ServicioEvento) private readonly detalleRepo: Repository<ServicioEvento>,
  ) {}

  // 1. Resumen de Ventas por Asesor / Vendedor
  async getVentasPorAsesor(idAgencia: string) {
    return this.eventoRepo
      .createQueryBuilder('e')
      .leftJoin('usuarios', 'u', 'u.id = e.id_usuario_asesor')
      .where('e.id_agencia = :idAgencia', { idAgencia })
      .select('u.nombre', 'vendedor')
      .addSelect('u.apellido', 'apellido')
      .addSelect('COUNT(e.id)', 'cantidad_eventos')
      .addSelect('SUM(e.precio_total)', 'monto_total_vendido')
      .groupBy('u.nombre, u.apellido')
      .orderBy('monto_total_vendido', 'DESC')
      .getRawMany();
  }

  // 2. Inteligencia de Comisiones entre Aliados
  async getBalanceComisiones(idAgencia: string) {
    // Comisiones que YO debo pagar (por usar equipos de otros)
    const porPagar = await this.detalleRepo
      .createQueryBuilder('se')
      .leftJoin('se.evento', 'e')
      .where('e.id_agencia = :idAgencia', { idAgencia })
      .andWhere('se.id_agencia_proveedora IS NOT NULL')
      .select('SUM(se.precio_final * (se.porcentaje_comision / 100))', 'total')
      .getRawOne();

    // Comisiones que OTROS me deben (por usar mis equipos)
    const porCobrar = await this.detalleRepo
      .createQueryBuilder('se')
      .where('se.id_agencia_proveedora = :idAgencia', { idAgencia })
      .select('SUM(se.precio_final * (se.porcentaje_comision / 100))', 'total')
      .getRawOne();

    return {
      gastos_por_comisiones: parseFloat(porPagar.total) || 0,
      ingresos_por_comisiones: parseFloat(porCobrar.total) || 0,
      balance_neto: (parseFloat(porCobrar.total) || 0) - (parseFloat(porPagar.total) || 0)
    };
  }

  // 3. Resumen Financiero General
  async getResumenGeneral(idAgencia: string) {
    const data = await this.eventoRepo
      .createQueryBuilder('e')
      .where('e.id_agencia = :idAgencia', { idAgencia })
      .select('SUM(e.precio_total)', 'facturado')
      .getRawOne();

    const pagos = await this.pagoRepo
      .createQueryBuilder('p')
      .where('p.id_agencia = :idAgencia', { idAgencia })
      .select('SUM(p.monto)', 'cobrado')
      .getRawOne();

    return {
      total_facturado: parseFloat(data.facturado) || 0,
      total_cobrado: parseFloat(pagos.cobrado) || 0,
      cuentas_por_cobrar: (parseFloat(data.facturado) || 0) - (parseFloat(pagos.cobrado) || 0)
    };
  }
}