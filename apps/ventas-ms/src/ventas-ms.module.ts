import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { VentasMsController } from './ventas-ms.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { MovimientoCabEntity, MovimientoDetEntity, ProductoEntity, VentaCabEntity, VentaDetEntity } from '@app/database';
import { VentasMsService } from './ventas-ms.service';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { MovimientosClientService } from './ventas/application/services/movimientos-client.service';
import { VentasFacade } from './ventas/application/facades/ventas.facade';
import { RegistrarVentaUseCase } from './ventas/application/use-cases/registrar-venta.usecase';

@Module({
  imports: [
      ConfigModule.forRoot({
      isGlobal: true,
    }),
     TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'mysql',
        host: config.get<string>('DB_HOST'),
        port: config.get<number>('DB_PORT'),
        username: config.get<string>('DB_USERNAME'),
        password: config.get<string>('DB_PASSWORD'),
        database: config.get<string>('DB_DATABASE'),
        entities: [VentaCabEntity, VentaDetEntity, MovimientoCabEntity, MovimientoDetEntity, ProductoEntity],
        synchronize: false,
      }),
    }),

    TypeOrmModule.forFeature([VentaCabEntity,
      VentaDetEntity,
      ProductoEntity,
      MovimientoCabEntity,
      MovimientoDetEntity,]),


    ClientsModule.register([
      {
        name: 'MOVIMIENTOS_SERVICE',
        transport: Transport.TCP,
        options: {
          host: '127.0.0.1',
          port: 3004,
        },
      },
    ]),
  ],
  controllers: [VentasMsController],
  providers: [VentasMsService, VentasFacade,
    RegistrarVentaUseCase,
    MovimientosClientService,],
})
export class VentasMsModule {}
