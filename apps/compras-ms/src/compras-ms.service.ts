import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  CompraCabEntity,
  CompraDetEntity,
  ProductoEntity,
} from '@app/database';
import {
  MOVIMIENTOS_PATTERNS,
  RegistrarCompraDto,
} from '@app/common';
import { ClientProxy } from '@nestjs/microservices';
import { Repository } from 'typeorm';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class ComprasMsService {
   constructor(
    @InjectRepository(CompraCabEntity)
    private readonly compraCabRepository: Repository<CompraCabEntity>,

    @InjectRepository(CompraDetEntity)
    private readonly compraDetRepository: Repository<CompraDetEntity>,

    @InjectRepository(ProductoEntity)
    private readonly productoRepository: Repository<ProductoEntity>,

  ) {}

  async registrarCompra(dto: RegistrarCompraDto) {
    for (const detalle of dto.detalles) {
      const producto = await this.productoRepository.findOne({
        where: { idProducto: detalle.idProducto },
      });

      if (!producto) {
        throw new NotFoundException(
          `Producto con id ${detalle.idProducto} no encontrado`,
        );
      }

      const nuevoCosto = detalle.precio;
      const nuevoPrecioVenta = Number((nuevoCosto * 1.35).toFixed(2));

      await this.productoRepository.update(detalle.idProducto, {
        costo: nuevoCosto,
        precioVenta: nuevoPrecioVenta,
      });
    }

    const resumen = this.calcularTotales(dto.detalles);

    const compraCab = this.compraCabRepository.create({
      subTotal: resumen.subtotal,
      igv: resumen.igv,
      total: resumen.total,
    });

    const compraGuardada = await this.compraCabRepository.save(compraCab);

    const detalles = dto.detalles.map((detalle) => {
      const subtotal = detalle.cantidad * detalle.precio;
      const igv = subtotal * 0.18;
      const total = subtotal + igv;

      return this.compraDetRepository.create({
        idCompraCab: compraGuardada.idCompraCab,
        idProducto: detalle.idProducto,
        cantidad: detalle.cantidad,
        precio: detalle.precio,
        subtotal,
        igv,
        total,
      });
    });

    const detallesGuardados = await this.compraDetRepository.save(detalles);

  

    return {
      ...compraGuardada,
      detalles: detallesGuardados,
    };
  }

  async listarCompras() {
    const compras = await this.compraCabRepository.find({
      order: {
        idCompraCab: 'DESC',
      },
    });

    const resultado: Array<CompraCabEntity & { detalles: CompraDetEntity[] }> = [];

    for (const compra of compras) {
      const detalles = await this.compraDetRepository.find({
        where: {
          idCompraCab: compra.idCompraCab,
        },
      });

      resultado.push({
        ...compra,
        detalles,
      });
    }

    return resultado;
  }

  private calcularTotales(detalles: RegistrarCompraDto['detalles']) {
    let subtotal = 0;
    let igv = 0;
    let total = 0;

    for (const detalle of detalles) {
      const subTotalDetalle = detalle.cantidad * detalle.precio;
      const igvDetalle = subTotalDetalle * 0.18;
      const totalDetalle = subTotalDetalle + igvDetalle;

      subtotal += subTotalDetalle;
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
