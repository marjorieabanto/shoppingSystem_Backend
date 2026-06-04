import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class CreateProductoDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  nombreProducto: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  nroLote: string;

  @ApiProperty()
  @IsNumber()
  @Min(0)
  costo: number;

  @ApiProperty()
  @IsNumber()
  @Min(0)
  precioVenta: number;
}