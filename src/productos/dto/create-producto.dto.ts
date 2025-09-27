import { IsDateString, IsInt, IsNotEmpty, IsString } from 'class-validator';

export class CreateProductoDto {
  @IsInt()
  idCategoria: number;

  @IsString()
  @IsNotEmpty()
  codigo: string;

  @IsString()
  @IsNotEmpty()
  descripcion: string;

  @IsDateString()
  fechaVencimiento?: string;
}
