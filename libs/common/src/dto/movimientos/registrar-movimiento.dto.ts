import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsNumber, Min, ValidateNested } from 'class-validator';

export class MovimientoDetalleDto {
  @ApiProperty()
  @IsNumber()
  idProducto: number;

  @ApiProperty()
  @IsNumber()
  @Min(1)
  cantidad: number;
}

export class RegistrarMovimientoDto {
  @ApiProperty({
    description: 'Id de la compra o venta que originó el movimiento',
  })
  @IsNumber()
  idDocumentoOrigen: number;

  @ApiProperty({ type: [MovimientoDetalleDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => MovimientoDetalleDto)
  detalles: MovimientoDetalleDto[];
}