import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { MovimientosMsModule } from './movimientos-ms.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    MovimientosMsModule,
    {
      transport: Transport.TCP,
      options: {
        host: '127.0.0.1',
        port: 3004,
      },
    },
  );

  await app.listen();
  console.log('Movimientos MS corriendo en puerto 3004');
}
bootstrap();
