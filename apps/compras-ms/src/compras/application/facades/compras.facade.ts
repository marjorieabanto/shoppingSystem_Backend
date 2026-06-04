import { Injectable } from '@nestjs/common';
import { RegistrarCompraDto } from '@app/common';
import { RegistrarCompraUseCase } from '../use-cases/registrar-compra.usecase';
import { MovimientosClientService } from '../services/movimientos-client.service';

@Injectable()
export class ComprasFacade {
  constructor(
    private readonly registrarCompraUseCase: RegistrarCompraUseCase,
    private readonly movimientosClientService: MovimientosClientService,
  ) {}

  async registrarCompra(dto: RegistrarCompraDto) {
    const compra = await this.registrarCompraUseCase.execute(dto);

    await this.movimientosClientService.registrarEntrada({
      idDocumentoOrigen: compra.idCompraCab,
      detalles: compra.detalles.map((detalle) => ({
        idProducto: detalle.idProducto,
        cantidad: detalle.cantidad,
      })),
    });

    return compra;
  }
}