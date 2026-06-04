import { Test, TestingModule } from '@nestjs/testing';
import { ProductosMsController } from './productos-ms.controller';
import { ProductosMsService } from './productos-ms.service';

describe('ProductosMsController', () => {
  let productosMsController: ProductosMsController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [ProductosMsController],
      providers: [ProductosMsService],
    }).compile();

    productosMsController = app.get<ProductosMsController>(ProductosMsController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(productosMsController.getHello()).toBe('Hello World!');
    });
  });
});
