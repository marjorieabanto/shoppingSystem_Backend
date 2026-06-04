import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { PRODUCTOS_PATTERNS, CreateProductoDto, UpdateProductoDto } from '@app/common';
import { ProductosMsService } from './productos-ms.service';

@Controller()
export class ProductosMsController {
  constructor(private readonly productosMsService: ProductosMsService) {}

  @MessagePattern(PRODUCTOS_PATTERNS.CREAR)
  crear(@Payload() dto: CreateProductoDto) {
    return this.productosMsService.crear(dto);
  }

  @MessagePattern(PRODUCTOS_PATTERNS.ACTUALIZAR)
  actualizar(@Payload() payload: { id: number; dto: UpdateProductoDto }) {
    return this.productosMsService.actualizar(payload.id, payload.dto);
  }

  @MessagePattern(PRODUCTOS_PATTERNS.LISTAR)
  listar() {
    return this.productosMsService.listar();
  }

  @MessagePattern(PRODUCTOS_PATTERNS.BUSCAR_POR_ID)
  buscarPorId(@Payload() id: number) {
    return this.productosMsService.buscarPorId(id);
  }
}
