import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { Agencia } from '../../agencias/agencia.entity';
import { ServicioEvento } from './servicio-evento.entity';

@Entity('eventos')
export class Evento {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'id_agencia' })
  id_agencia: string;

  @ManyToOne(() => Agencia)
  @JoinColumn({ name: 'id_agencia' })
  agencia: Agencia;

  @Column({ length: 100 })
  nombre_evento: string;

  @Column({ default: 'cotizacion' })
  estado: string; // cotizacion, reservado, en_curso, finalizado

  @Column({ type: 'date' })
  fecha_evento: string;

  @Column({ type: 'time' })
  hora_inicio: string;

  @Column({ type: 'time' })
  hora_fin: string;

  @Column({ type: 'text' })
  direccion_entrega: string;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  precio_total: number;

  @OneToMany(() => ServicioEvento, (se) => se.evento, { cascade: true })
  detalles: ServicioEvento[];

  @CreateDateColumn()
  createdAt: Date;
}