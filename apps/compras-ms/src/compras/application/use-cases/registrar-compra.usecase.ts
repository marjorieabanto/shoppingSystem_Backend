import { Injectable } from '@nestjs/common';
import { RegistrarCompraDto } from '@app/common';
import { ComprasMsService } from 'apps/compras-ms/src/compras-ms.service';

@Injectable()
export class RegistrarCompraUseCase {
  constructor(private readonly comprasService: ComprasMsService) {}

  execute(dto: RegistrarCompraDto) {
    return this.comprasService.registrarCompra(dto);
  }
}