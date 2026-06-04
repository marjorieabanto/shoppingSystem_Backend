import { Body, Controller, Get, Inject, Param, ParseIntPipe, Post, Put, UseGuards } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { firstValueFrom } from 'rxjs';
import { PRODUCTOS_PATTERNS, CreateProductoDto, UpdateProductoDto } from '@app/common';
import { JwtAuthGuard } from '../security/jwt-auth.guard';

@ApiTags('Productos')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('productos')
export class ProductosController {
  constructor(
    @Inject('PRODUCTOS_SERVICE')
    private readonly productosClient: ClientProxy,
  ) {}

  @Post()
  crear(@Body() dto: CreateProductoDto) {
    return firstValueFrom(
      this.productosClient.send(PRODUCTOS_PATTERNS.CREAR, dto),
    );
  }

  @Put(':id')
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateProductoDto,
  ) {
    return firstValueFrom(
      this.productosClient.send(PRODUCTOS_PATTERNS.ACTUALIZAR, { id, dto }),
    );
  }

  @Get()
  listar() {
    return firstValueFrom(
      this.productosClient.send(PRODUCTOS_PATTERNS.LISTAR, {}),
    );
  }
}