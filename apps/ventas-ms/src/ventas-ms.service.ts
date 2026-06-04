import { Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { InjectRepository } from '@nestjs/typeorm';
import {
  MovimientoCabEntity,
  MovimientoDetEntity,
  ProductoEntity,
  VentaCabEntity,
  VentaDetEntity,
} from '@app/database';
import { RegistrarVentaDto } from '@app/common';
import { Repository } from 'typeorm';

@Injectable()
export class VentasMsService {
  constructor(
    @InjectRepository(VentaCabEntity)
    private readonly ventaCabRepository: Repository<VentaCabEntity>,

    @InjectRepository(VentaDetEntity)
    private readonly ventaDetRepository: Repository<VentaDetEntity>,

    @InjectRepository(ProductoEntity)
    private readonly productoRepository: Repository<ProductoEntity>,

    @InjectRepository(MovimientoCabEntity)
    private readonly movimientoCabRepository: Repository<MovimientoCabEntity>,

    @InjectRepository(MovimientoDetEntity)
    private readonly movimientoDetRepository: Repository<MovimientoDetEntity>,
  ) {}

  async registrarVenta(dto: RegistrarVentaDto) {
    for (const detalle of dto.detalles) {
      const producto = await this.productoRepository.findOne({
        where: { idProducto: detalle.idProducto },
      });

      if (!producto) {
       throw new RpcException({
        statusCode: 404,
        message: `Producto con id ${detalle.idProducto} no encontrado`,
        error: 'Not Found',
      });
      }

      const stockDisponible = await this.obtenerStockProducto(
        detalle.idProducto,
      );

      if (stockDisponible < detalle.cantidad) {
        throw new RpcException({
          statusCode: 400,
          message: `Stock insuficiente para el producto ${detalle.idProducto}. Stock disponible: ${stockDisponible}`,
          error: 'Bad Request',
        });
      }
    }

    const resumen = this.calcularTotales(dto.detalles);

    const ventaCab = this.ventaCabRepository.create({
      subtotal: resumen.subtotal,
      igv: resumen.igv,
      total: resumen.total,
    });

    const ventaGuardada = await this.ventaCabRepository.save(ventaCab);

    const detalles = dto.detalles.map((detalle) => {
      const subtotal = detalle.cantidad * detalle.precio;
      const igv = subtotal * 0.18;
      const total = subtotal + igv;

      return this.ventaDetRepository.create({
        idVentaCab: ventaGuardada.idVentaCab,
        idProducto: detalle.idProducto,
        cantidad: detalle.cantidad,
        precio: detalle.precio,
        subtotal,
        igv,
        total,
      });
    });

    const detallesGuardados = await this.ventaDetRepository.save(detalles);

    return {
      ...ventaGuardada,
      detalles: detallesGuardados,
    };
  }

  async listarVentas() {
    const ventas = await this.ventaCabRepository.find({
      order: {
        idVentaCab: 'DESC',
      },
    });

    const resultado: Array<VentaCabEntity & { detalles: VentaDetEntity[] }> = [];

    for (const venta of ventas) {
      const detalles = await this.ventaDetRepository.find({
        where: {
          idVentaCab: venta.idVentaCab,
        },
      });

      resultado.push({
        ...venta,
        detalles,
      });
    }

    return resultado;
  }

  async obtenerStockProducto(idProducto: number) {
    const movimientos = await this.movimientoDetRepository
      .createQueryBuilder('md')
      .innerJoin(
        MovimientoCabEntity,
        'mc',
        'mc.id_movimiento_cab = md.id_movimiento_cab',
      )
      .select([
        `SUM(
          CASE 
            WHEN mc.id_tipo_movimiento = 1 THEN md.cantidad
            WHEN mc.id_tipo_movimiento = 2 THEN -md.cantidad
            ELSE 0
          END
        ) AS stock`,
      ])
      .where('md.id_producto = :idProducto', { idProducto })
      .getRawOne();

    return Number(movimientos?.stock || 0);
  }

  private calcularTotales(detalles: RegistrarVentaDto['detalles']) {
    let subtotal = 0;
    let igv = 0;
    let total = 0;

    for (const detalle of detalles) {
      const subtotalDetalle = detalle.cantidad * detalle.precio;
      const igvDetalle = subtotalDetalle * 0.18;
      const totalDetalle = subtotalDetalle + igvDetalle;

      subtotal += subtotalDetalle;
      igv += igvDetalle;
      total += totalDetalle;
    }

    return {
      subtotal,
      igv,
      total,
    };
  }
}
