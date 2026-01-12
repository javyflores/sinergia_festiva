import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('agencias')
export class Agencia {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 100 })
  nombre: string;

  @Column({ unique: true, length: 20 })
  rif: string;

  @Column({ nullable: true })
  correo_contacto: string;

  @Column({ nullable: true })
  telefono_contacto: string;

  @Column({ type: 'text', nullable: true })
  direccion_oficina: string;

  @Column({ default: 'activo' })
  estado_suscripcion: string;

  @CreateDateColumn()
  createdAt: Date;
}