import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ComprasMsController } from './compras-ms.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { ComprasMsService } from './compras-ms.service';
import { CompraCabEntity } from '@app/database/entities/compra-cab.entity';
import { CompraDetEntity } from '@app/database/entities/compra-det.entity';
import { ProductoEntity } from '@app/database/entities/producto.entity';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ComprasFacade } from './compras/application/facades/compras.facade';
import { RegistrarCompraUseCase } from './compras/application/use-cases/registrar-compra.usecase';
import { MovimientosClientService } from './compras/application/services/movimientos-client.service';

@Module({
  imports: [  ConfigModule.forRoot({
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
          entities: [CompraDetEntity, CompraCabEntity,ProductoEntity],
          synchronize: false,
        }),
      }),
      
  
      TypeOrmModule.forFeature([ CompraCabEntity,
      CompraDetEntity,
      ProductoEntity,]),
    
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
  controllers: [ComprasMsController],
  providers: [ComprasMsService,
    ComprasFacade,
    RegistrarCompraUseCase,
    MovimientosClientService,],
})
export class ComprasMsModule {}
