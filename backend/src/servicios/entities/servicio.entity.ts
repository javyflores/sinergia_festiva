import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Agencia } from '../../agencias/agencia.entity';

@Entity('servicios')
export class Servicio {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  id_agencia: string;

  @ManyToOne(() => Agencia)
  @JoinColumn({ name: 'id_agencia' })
  agencia: Agencia;

  @Column({ length: 100 })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ length: 50 })
  tipo: string; // inflable, comida, decoracion, etc.

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  precio_base: number;

  @Column({ length: 30, nullable: true })
  unidad_precio: string; // por_hora, por_evento

  @Column({ default: false })
  es_compartido_red: boolean;

  @Column({ type: 'json', nullable: true })
  urls_imagenes: any;

  @Column({ default: true })
  esta_activo: boolean;

  @CreateDateColumn()
  createdAt: Date;
}