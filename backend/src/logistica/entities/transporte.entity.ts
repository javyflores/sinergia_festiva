import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Evento } from '../../eventos/entities/evento.entity';
import { Usuario } from '../../usuarios/entities/usuario.entity';
import { Agencia } from '../../agencias/agencia.entity';

@Entity('solicitudes_transporte')
export class Transporte {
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

  @Column({ name: 'id_transportista', nullable: true })
  id_transportista: string;

  @ManyToOne(() => Usuario)
  @JoinColumn({ name: 'id_transportista' })
  transportista: Usuario;

  @Column({ length: 30, nullable: true })
  tipo_vehiculo: string; // Camión 350, Pick-up, Van

  @Column({ type: 'numeric', precision: 10, scale: 2, nullable: true })
  costo_transporte: number;

  @Column({ default: 'pendiente' })
  estado: string; // pendiente, asignado, en_ruta, entregado, completado

  @CreateDateColumn()
  createdAt: Date;
}