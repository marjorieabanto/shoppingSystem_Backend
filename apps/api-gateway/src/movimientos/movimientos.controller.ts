import {
  Body,
  Controller,
  Get,
  Inject,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { firstValueFrom } from 'rxjs';
import {
  MOVIMIENTOS_PATTERNS,
  RegistrarMovimientoDto,
} from '@app/common';
import { JwtAuthGuard } from '../security/jwt-auth.guard';

@ApiTags('Movimientos')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('movimientos')
export class MovimientosController {
  constructor(
    @Inject('MOVIMIENTOS_SERVICE')
    private readonly movimientosClient: ClientProxy,
  ) {}

  @Post('entrada')
  registrarEntrada(@Body() dto: RegistrarMovimientoDto) {
    return firstValueFrom(
      this.movimientosClient.send(
        MOVIMIENTOS_PATTERNS.REGISTRAR_ENTRADA,
        dto,
      ),
    );
  }

  @Post('salida')
  registrarSalida(@Body() dto: RegistrarMovimientoDto) {
    return firstValueFrom(
      this.movimientosClient.send(
        MOVIMIENTOS_PATTERNS.REGISTRAR_SALIDA,
        dto,
      ),
    );
  }

  @Get('kardex')
  listarKardex() {
    return firstValueFrom(
      this.movimientosClient.send(MOVIMIENTOS_PATTERNS.KARDEX, {}),
    );
  }

  @Get('kardex/:idProducto')
  listarKardexPorProducto(
    @Param('idProducto', ParseIntPipe) idProducto: number,
  ) {
    return firstValueFrom(
      this.movimientosClient.send(
        MOVIMIENTOS_PATTERNS.KARDEX_PRODUCTO,
        idProducto,
      ),
    );
  }

  @Get('stock-productos')
    listarStockProductos() {
    return firstValueFrom(
        this.movimientosClient.send(
        MOVIMIENTOS_PATTERNS.STOCK_PRODUCTOS,
        {},
        ),
    );
}
}