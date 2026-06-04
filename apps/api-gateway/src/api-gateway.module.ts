import { Module } from '@nestjs/common';
import { ProductosController } from './productos/productos.controller';
import { ApiGatewayService } from './api-gateway.service';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { ProductosModule } from './productos/productos.module';
import { MovimientosModule } from './movimientos/movimientos.module';
import { ComprasModule } from './compras/compras.module';
import { VentasModule } from './ventas/ventas.module';

@Module({
  imports: [
      ConfigModule.forRoot({
      isGlobal: true,
    }),
    AuthModule,
    ProductosModule,
    MovimientosModule,
    ComprasModule,
    VentasModule,
  ],
  

})
export class ApiGatewayModule {}
