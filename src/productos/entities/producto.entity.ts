import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Categoria } from '../../categorias/entities/categoria.entity';

@Entity('productos')
export class Producto {
  @PrimaryGeneratedColumn('identity')
  id: number;

  @ManyToOne(() => Categoria, (categoria) => categoria.productos, {
    eager: true,
  })
  @JoinColumn({ name: 'id_categoria' })
  categoria: Categoria;

  @Column('varchar', { length: 20 })
  codigo: string;

  @Column('varchar', { length: 50 })
  descripcion: string;

  @Column({ type: 'date', nullable: true })
  fechaVencimiento: Date;
}
