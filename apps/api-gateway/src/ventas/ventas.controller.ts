import {
  Body,
  Controller,
  Get,
  HttpException,
  HttpStatus,
  Inject,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { firstValueFrom, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import {
  RegistrarVentaDto,
  VENTAS_PATTERNS,
} from '@app/common';
import { JwtAuthGuard } from '../security/jwt-auth.guard';
@ApiTags('Ventas')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('ventas')
export class VentasController {
   constructor(
    @Inject('VENTAS_SERVICE')
    private readonly ventasClient: ClientProxy,
  ) {}

  @Post()
  registrar(@Body() dto: RegistrarVentaDto) {
    return firstValueFrom(
      this.ventasClient.send(VENTAS_PATTERNS.REGISTRAR, dto).pipe(
        catchError((error) => {
          return throwError(() => this.mapRpcErrorToHttpException(error));
        }),
      ),
    );
  }

  @Get()
  listar() {
    return firstValueFrom(
      this.ventasClient.send(VENTAS_PATTERNS.LISTAR, {}).pipe(
        catchError((error) => {
          return throwError(() => this.mapRpcErrorToHttpException(error));
        }),
      ),
    );
  }

  private mapRpcErrorToHttpException(error: any): HttpException {
    const rpcError = error?.response || error;

    const statusCode =
      rpcError?.statusCode || rpcError?.status || HttpStatus.INTERNAL_SERVER_ERROR;

    const message =
      rpcError?.message || 'Ocurrió un error interno en el microservicio de ventas';

    return new HttpException(
      {
        statusCode,
        message,
        error: rpcError?.error || 'Error',
      },
      statusCode,
    );
  }
}