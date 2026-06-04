import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
nest g app api-gateway
nest g app productos-ms
nest g app compras-ms
nest g app ventas-ms
nest g app movimientos-ms