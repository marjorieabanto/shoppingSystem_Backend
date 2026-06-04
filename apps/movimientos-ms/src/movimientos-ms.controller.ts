import { Controller } from '@nestjs/common';
import { MovimientosMsService } from './movimientos-ms.service';
import { MOVIMIENTOS_PATTERNS, RegistrarMovimientoDto } from '@app/common';
import { MessagePattern, Payload } from '@nestjs/microservices';


@Controller()
export class MovimientosMsController {
    constructor(private readonly movimientosService: MovimientosMsService) {}

  @MessagePattern(MOVIMIENTOS_PATTERNS.REGISTRAR_ENTRADA)
  registrarEntrada(@Payload() dto: RegistrarMovimientoDto) {
    return this.movimientosService.registrarEntrada(dto);
  }

  @MessagePattern(MOVIMIENTOS_PATTERNS.REGISTRAR_SALIDA)
  registrarSalida(@Payload() dto: RegistrarMovimientoDto) {
    return this.movimientosService.registrarSalida(dto);
  }

  @MessagePattern(MOVIMIENTOS_PATTERNS.KARDEX)
  listarKardex() {
    return this.movimientosService.listarKardex();
  }

  @MessagePattern(MOVIMIENTOS_PATTERNS.KARDEX_PRODUCTO)
  listarKardexPorProducto(@Payload() idProducto: number) {
    return this.movimientosService.listarKardexPorProducto(idProducto);
  }

  @MessagePattern(MOVIMIENTOS_PATTERNS.STOCK_PRODUCTOS)
  listarStockProductos() {
    return this.movimientosService.listarStockProductos();
  }
}
