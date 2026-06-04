import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { MOVIMIENTOS_PATTERNS } from '@app/common';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class MovimientosClientService {
  constructor(
    @Inject('MOVIMIENTOS_SERVICE')
    private readonly movimientosClient: ClientProxy,
  ) {}

  registrarEntrada(data: {
    idDocumentoOrigen: number;
    detalles: {
      idProducto: number;
      cantidad: number;
    }[];
  }) {
    return firstValueFrom(
      this.movimientosClient.send(
        MOVIMIENTOS_PATTERNS.REGISTRAR_ENTRADA,
        data,
      ),
    );
  }
}