import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ProductosMsController } from './productos-ms.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { ProductoEntity } from '@app/database';
import { ProductosMsService } from './productos-ms.service';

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
        entities: [ProductoEntity],
        synchronize: false,
      }),
    }),

    TypeOrmModule.forFeature([ProductoEntity]),
  
  ],
  controllers: [ProductosMsController],
  providers: [ProductosMsService],
})
export class ProductosMsModule {}
