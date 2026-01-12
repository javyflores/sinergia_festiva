import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Agencia } from '../../agencias/agencia.entity';
import { Role } from '../../roles/entities/role.entity';

@Entity('usuarios')
export class Usuario {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'id_agencia' })
  id_agencia: string;

  @Column({ name: 'id_rol' })
  id_rol: string;

  @ManyToOne(() => Agencia)
  @JoinColumn({ name: 'id_agencia' })
  agencia: Agencia;

  @ManyToOne(() => Role)
  @JoinColumn({ name: 'id_rol' })
  rol: Role;

  @Column({ length: 50 })
  nombre: string;

  @Column({ length: 50, nullable: true })
  apellido: string;

  @Column({ unique: true, length: 100 })
  correo_electronico: string;

  @Column({ select: false }) // Por seguridad, no trae el hash en consultas simples
  hash_contrasena: string;

  @Column({ length: 20, nullable: true })
  numero_telefono: string;

  @Column({ default: 'activo' })
  estado: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}