import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import {
  RegistrarVentaDto,
  VENTAS_PATTERNS,
} from '@app/common';
import { VentasFacade } from './ventas/application/facades/ventas.facade';
import { VentasMsService } from './ventas-ms.service';
@Controller()
export class VentasMsController {
  constructor(private readonly ventasMsService: VentasMsService, 
    private readonly ventasFacade: VentasFacade,) {}

  

  @MessagePattern(VENTAS_PATTERNS.REGISTRAR)
  registrar(@Payload() dto: RegistrarVentaDto) {
    return this.ventasFacade.registrarVenta(dto);
  }

  @MessagePattern(VENTAS_PATTERNS.LISTAR)
  listar() {
    return this.ventasMsService.listarVentas();
  }
}
