import { Injectable } from '@nestjs/common';
import { RegistrarVentaDto } from '@app/common';

import { VentasMsService } from 'apps/ventas-ms/src/ventas-ms.service';

@Injectable()
export class RegistrarVentaUseCase {
  constructor(private readonly ventasService: VentasMsService) {}

  execute(dto: RegistrarVentaDto) {
    return this.ventasService.registrarVenta(dto);
  }
}