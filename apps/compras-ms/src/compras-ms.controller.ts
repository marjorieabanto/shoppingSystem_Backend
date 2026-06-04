import { Controller, Get } from '@nestjs/common';
import { ComprasMsService } from './compras-ms.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { COMPRAS_PATTERNS } from '@app/common/patterns/compras.pattern';
import { RegistrarCompraDto } from '@app/common/dto/compras/registrar-compra.dto';
import { ComprasFacade } from './compras/application/facades/compras.facade';


@Controller()
export class ComprasMsController {
  constructor(private readonly comprasMsService: ComprasMsService,private readonly comprasFacade: ComprasFacade,) {}


  @MessagePattern(COMPRAS_PATTERNS.REGISTRAR)
  registrar(@Payload() dto: RegistrarCompraDto) {
    return this.comprasFacade.registrarCompra(dto);
  }

  @MessagePattern(COMPRAS_PATTERNS.LISTAR)
  listar() {
    return this.comprasMsService.listarCompras();
  }
}
