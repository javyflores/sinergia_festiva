import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Servicio } from '../../servicios/entities/servicio.entity';
import { Agencia } from '../../agencias/agencia.entity';

@Entity('inventario_unidades')
export class InventarioUnidad {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'id_servicio' })
  id_servicio: string;

  @Column({ name: 'id_agencia' })
  id_agencia: string;

  @ManyToOne(() => Servicio)
  @JoinColumn({ name: 'id_servicio' })
  servicio: Servicio;

  @ManyToOne(() => Agencia)
  @JoinColumn({ name: 'id_agencia' })
  agencia: Agencia;

  @Column({ length: 50, nullable: true })
  numero_serie: string; // Ejemplo: "MICK-01"

  @Column({ default: 'disponible' })
  estado: string; // disponible, mantenimiento, alquilado, sucio

  @Column({ type: 'text', nullable: true })
  ubicacion_actual: string; // Ejemplo: "Almacén Central"

  @CreateDateColumn()
  createdAt: Date;
}