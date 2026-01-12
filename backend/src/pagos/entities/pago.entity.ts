import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Evento } from '../../eventos/entities/evento.entity';
import { Agencia } from '../../agencias/agencia.entity';

@Entity('pagos')
export class Pago {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'id_agencia' })
  id_agencia: string;

  @ManyToOne(() => Agencia)
  @JoinColumn({ name: 'id_agencia' })
  agencia: Agencia;

  @Column({ name: 'id_evento' })
  id_evento: string;

  @ManyToOne(() => Evento)
  @JoinColumn({ name: 'id_evento' })
  evento: Evento;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  monto: number;

  @Column({ length: 20 })
  moneda: string; // USD, VES

  @Column({ length: 50 })
  metodo_pago: string; // Efectivo, Transferencia, Zelle, Pago Móvil

  @Column({ length: 100, nullable: true })
  referencia: string; // Número de confirmación

  @Column({ type: 'date', default: () => 'CURRENT_DATE' })
  fecha_pago: string;

  @CreateDateColumn()
  createdAt: Date;
}