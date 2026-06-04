import { Test, TestingModule } from '@nestjs/testing';
import { ComprasMsController } from './compras-ms.controller';
import { ComprasMsService } from './compras-ms.service';

describe('ComprasMsController', () => {
  let comprasMsController: ComprasMsController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [ComprasMsController],
      providers: [ComprasMsService],
    }).compile();

    comprasMsController = app.get<ComprasMsController>(ComprasMsController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(comprasMsController.getHello()).toBe('Hello World!');
    });
  });
});
