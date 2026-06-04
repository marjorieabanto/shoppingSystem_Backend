import {
  Body,
  Controller,
  Get,
  Inject,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { firstValueFrom } from 'rxjs';
import {
  COMPRAS_PATTERNS,
  RegistrarCompraDto,
} from '@app/common';
import { JwtAuthGuard } from '../security/jwt-auth.guard';

@ApiTags('Compras')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('compras')
export class ComprasController {
  constructor(
    @Inject('COMPRAS_SERVICE')
    private readonly comprasClient: ClientProxy,
  ) {}

  @Post()
  registrar(@Body() dto: RegistrarCompraDto) {
    return firstValueFrom(
      this.comprasClient.send(COMPRAS_PATTERNS.REGISTRAR, dto),
    );
  }

  @Get()
  listar() {
    return firstValueFrom(
      this.comprasClient.send(COMPRAS_PATTERNS.LISTAR, {}),
    );
  }
}