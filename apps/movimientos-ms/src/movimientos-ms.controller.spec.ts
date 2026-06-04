import { Test, TestingModule } from '@nestjs/testing';
import { MovimientosMsController } from './movimientos-ms.controller';
import { MovimientosMsService } from './movimientos-ms.service';

describe('MovimientosMsController', () => {
  let movimientosMsController: MovimientosMsController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [MovimientosMsController],
      providers: [MovimientosMsService],
    }).compile();

    movimientosMsController = app.get<MovimientosMsController>(MovimientosMsController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(movimientosMsController.getHello()).toBe('Hello World!');
    });
  });
});
