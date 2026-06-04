import { Injectable } from '@nestjs/common';
import { RegistrarVentaDto } from '@app/common';
import { RegistrarVentaUseCase } from '../use-cases/registrar-venta.usecase';
import { MovimientosClientService } from '../services/movimientos-client.service';

@Injectable()
export class VentasFacade {
  constructor(
    private readonly registrarVentaUseCase: RegistrarVentaUseCase,
    private readonly movimientosClientService: MovimientosClientService,
  ) {}

  async registrarVenta(dto: RegistrarVentaDto) {
    const venta = await this.registrarVentaUseCase.execute(dto);

    await this.movimientosClientService.registrarSalida({
      idDocumentoOrigen: venta.idVentaCab,
      detalles: venta.detalles.map((detalle) => ({
        idProducto: detalle.idProducto,
        cantidad: detalle.cantidad,
      })),
    });

    return venta;
  }
}