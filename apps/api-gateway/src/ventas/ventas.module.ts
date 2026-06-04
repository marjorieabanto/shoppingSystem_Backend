import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { VentasController } from './ventas.controller';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'VENTAS_SERVICE',
        transport: Transport.TCP,
        options: {
          host: '127.0.0.1',
          port: 3003,
        },
      },
    ]),
  ],
  controllers: [VentasController],
})
export class VentasModule {}