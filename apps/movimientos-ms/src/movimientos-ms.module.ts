import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { MovimientoCabEntity, MovimientoDetEntity } from '@app/database';
import { MovimientosMsController } from './movimientos-ms.controller';
import { MovimientosMsService } from './movimientos-ms.service';
import { ProductoEntity } from '@app/database';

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
        entities: [MovimientoCabEntity, MovimientoDetEntity, ProductoEntity],
        synchronize: false,
      }),
    }),

    TypeOrmModule.forFeature([MovimientoCabEntity, MovimientoDetEntity, ProductoEntity,]),
  ],
  controllers: [MovimientosMsController],
  providers: [MovimientosMsService],
})
export class MovimientosMsModule {}
