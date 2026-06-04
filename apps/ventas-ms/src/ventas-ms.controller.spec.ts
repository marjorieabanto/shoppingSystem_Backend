import { Test, TestingModule } from '@nestjs/testing';
import { VentasMsController } from './ventas-ms.controller';
import { VentasMsService } from './ventas-ms.service';

describe('VentasMsController', () => {
  let ventasMsController: VentasMsController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [VentasMsController],
      providers: [VentasMsService],
    }).compile();

    ventasMsController = app.get<VentasMsController>(VentasMsController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(ventasMsController.getHello()).toBe('Hello World!');
    });
  });
});
