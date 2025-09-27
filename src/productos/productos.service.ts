import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Producto } from './entities/producto.entity';
import { Categoria } from '../categorias/entities/categoria.entity';
import { CreateProductoDto } from './dto/create-producto.dto';

@Injectable()
export class ProductosService {
  constructor(
    @InjectRepository(Producto)
    private readonly productoRepo: Repository<Producto>,

    @InjectRepository(Categoria)
    private readonly categoriaRepo: Repository<Categoria>,
  ) {}

  async create(dto: CreateProductoDto): Promise<Producto> {
    const categoria = await this.categoriaRepo.findOne({
      where: { id: dto.idCategoria },
    });
    if (!categoria) throw new NotFoundException('Categoría no encontrada');

    const producto = this.productoRepo.create(dto);
    return this.productoRepo.save(producto);
  }

  findAll(): Promise<Producto[]> {
    return this.productoRepo.find({ relations: ['categoria'] });
  }

  async findOne(id: number): Promise<Producto> {
    const producto = await this.productoRepo.findOne({
      where: { id },
      relations: ['categoria'],
    });
    if (!producto) throw new NotFoundException('Producto no encontrado');
    return producto;
  }

  async update(id: number, dto: Partial<CreateProductoDto>): Promise<Producto> {
    if (dto.idCategoria) {
      const categoria = await this.categoriaRepo.findOne({
        where: { id: dto.idCategoria },
      });
      if (!categoria) throw new NotFoundException('Categoría no encontrada');
    }

    const producto = await this.findOne(id);
    this.productoRepo.merge(producto, dto);
    return this.productoRepo.save(producto);
  }

  async remove(id: number): Promise<Producto> {
    const producto = await this.findOne(id);
    return this.productoRepo.remove(producto);
  }
}
