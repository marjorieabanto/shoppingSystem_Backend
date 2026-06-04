import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  MovimientoCabEntity,
  MovimientoDetEntity,
  ProductoEntity,
} from '@app/database';
import { RegistrarMovimientoDto } from '@app/common';
import { Repository } from 'typeorm';

@Injectable()
export class MovimientosMsService {
  constructor(
    @InjectRepository(MovimientoCabEntity)
    private readonly movimientoCabRepository: Repository<MovimientoCabEntity>,

    @InjectRepository(MovimientoDetEntity)
    private readonly movimientoDetRepository: Repository<MovimientoDetEntity>,

    @InjectRepository(ProductoEntity)
    private readonly productoRepository: Repository<ProductoEntity>,
  ) {}

  async registrarEntrada(dto: RegistrarMovimientoDto) {
    return this.registrarMovimiento(1, dto);
  }

  async registrarSalida(dto: RegistrarMovimientoDto) {
    return this.registrarMovimiento(2, dto);
  }

  private async registrarMovimiento(
    tipoMovimiento: number,
    dto: RegistrarMovimientoDto,
  ) {
    for (const detalle of dto.detalles) {
      const producto = await this.productoRepository.findOne({
        where: { idProducto: detalle.idProducto },
      });

      if (!producto) {
        throw new NotFoundException(
          `Producto con id ${detalle.idProducto} no encontrado`,
        );
      }
    }

    const movimientoCab = this.movimientoCabRepository.create({
      idTipoMovimiento: tipoMovimiento,
      idDocumentoOrigen: dto.idDocumentoOrigen,
    });

    const movimientoGuardado =
      await this.movimientoCabRepository.save(movimientoCab);

    const detalles = dto.detalles.map((detalle) =>
      this.movimientoDetRepository.create({
        idMovimientoCab: movimientoGuardado.idMovimientoCab,
        idProducto: detalle.idProducto,
        cantidad: detalle.cantidad,
      }),
    );

    const detallesGuardados =
      await this.movimientoDetRepository.save(detalles);

    return {
      ...movimientoGuardado,
      detalles: detallesGuardados,
    };
  }

  async listarKardex() {
    return this.movimientoDetRepository
      .createQueryBuilder('md')
      .innerJoin(
        MovimientoCabEntity,
        'mc',
        'mc.id_movimiento_cab = md.id_movimiento_cab',
      )
      .innerJoin(
        ProductoEntity,
        'p',
        'p.id_producto = md.id_producto',
      )
      .select([
        'p.id_producto AS idProducto',
        'p.nombre_producto AS nombreProducto',
        'mc.fec_registro AS fecha',
        `CASE 
          WHEN mc.id_tipo_movimiento = 1 THEN 'ENTRADA'
          WHEN mc.id_tipo_movimiento = 2 THEN 'SALIDA'
        END AS tipoMovimiento`,
        'md.cantidad AS cantidad',
        'mc.id_documento_origen AS idDocumentoOrigen',
      ])
      .orderBy('mc.fec_registro', 'DESC')
      .getRawMany();
  }

  async listarKardexPorProducto(idProducto: number) {
    return this.movimientoDetRepository
      .createQueryBuilder('md')
      .innerJoin(
        MovimientoCabEntity,
        'mc',
        'mc.id_movimiento_cab = md.id_movimiento_cab',
      )
      .innerJoin(
        ProductoEntity,
        'p',
        'p.id_producto = md.id_producto',
      )
      .select([
        'p.id_producto AS idProducto',
        'p.nombre_producto AS nombreProducto',
        'mc.fec_registro AS fecha',
        `CASE 
          WHEN mc.id_tipo_movimiento = 1 THEN 'ENTRADA'
          WHEN mc.id_tipo_movimiento = 2 THEN 'SALIDA'
        END AS tipoMovimiento`,
        'md.cantidad AS cantidad',
        'mc.id_documento_origen AS idDocumentoOrigen',
      ])
      .where('p.id_producto = :idProducto', { idProducto })
      .orderBy('mc.fec_registro', 'DESC')
      .getRawMany();
  }

  async listarStockProductos() {
    const productos = await this.productoRepository
      .createQueryBuilder('p')
      .leftJoin(
        MovimientoDetEntity,
        'md',
        'md.id_producto = p.id_producto',
      )
      .leftJoin(
        MovimientoCabEntity,
        'mc',
        'mc.id_movimiento_cab = md.id_movimiento_cab',
      )
      .select([
        'p.id_producto AS idProducto',
        'p.nombre_producto AS nombreProducto',
        'p.costo AS costo',
        'p.precio_venta AS precioVenta',
        `COALESCE(
          SUM(
            CASE
              WHEN mc.id_tipo_movimiento = 1 THEN md.cantidad
              WHEN mc.id_tipo_movimiento = 2 THEN -md.cantidad
              ELSE 0
            END
          ), 0
        ) AS stockActual`,
      ])
      .groupBy('p.id_producto')
      .addGroupBy('p.nombre_producto')
      .addGroupBy('p.costo')
      .addGroupBy('p.precio_venta')
      .orderBy('p.id_producto', 'ASC')
      .getRawMany();

    return productos.map((producto) => ({
      idProducto: Number(producto.idProducto),
      nombreProducto: producto.nombreProducto,
      costo: Number(producto.costo),
      precioVenta: Number(producto.precioVenta),
      stockActual: Number(producto.stockActual),
    }));
  }
}
