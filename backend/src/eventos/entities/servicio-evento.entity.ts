import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Evento } from './evento.entity';
import { Servicio } from '../../servicios/entities/servicio.entity';
import { InventarioUnidad } from '../../inventario/entities/inventario.entity';

@Entity('servicios_evento')
export class ServicioEvento {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  id_evento: string;

  @ManyToOne(() => Evento, (e) => e.detalles)
  @JoinColumn({ name: 'id_evento' })
  evento: Evento;

  @Column()
  id_servicio: string;

  @ManyToOne(() => Servicio)
  @JoinColumn({ name: 'id_servicio' })
  servicio: Servicio;

  @Column({ nullable: true })
  id_unidad_asignada: string;

  @ManyToOne(() => InventarioUnidad)
  @JoinColumn({ name: 'id_unidad_asignada' })
  unidad: InventarioUnidad;

  @Column({ default: 1 })
  cantidad: number;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  precio_final: number;
}