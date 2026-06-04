import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ComprasController } from './compras.controller';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'COMPRAS_SERVICE',
        transport: Transport.TCP,
        options: {
          host: '127.0.0.1',
          port: 3002,
        },
      },
    ]),
  ],
  controllers: [ComprasController],
})
export class ComprasModule {}