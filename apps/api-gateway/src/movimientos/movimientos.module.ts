import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { MovimientosController } from './movimientos.controller';


@Module({
  imports: [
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
  controllers: [MovimientosController],
})
export class MovimientosModule {}