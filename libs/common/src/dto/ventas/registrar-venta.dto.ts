import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsNumber, Min, ValidateNested } from 'class-validator';

export class VentaDetalleDto {
  @ApiProperty()
  @IsNumber()
  idProducto: number;

  @ApiProperty()
  @IsNumber()
  @Min(1)
  cantidad: number;

  @ApiProperty()
  @IsNumber()
  @Min(0)
  precio: number;
}

export class RegistrarVentaDto {
  @ApiProperty({ type: [VentaDetalleDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => VentaDetalleDto)
  detalles: VentaDetalleDto[];
}