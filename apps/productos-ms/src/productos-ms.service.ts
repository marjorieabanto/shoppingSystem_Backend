import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ProductoEntity } from '@app/database';
import { Repository } from 'typeorm';
import { CreateProductoDto, UpdateProductoDto } from '@app/common';

@Injectable()
export class ProductosMsService {
   constructor(
     @InjectRepository(ProductoEntity)
     private readonly productoRepository: Repository<ProductoEntity>,
   ) {}
 
   async crear(dto: CreateProductoDto) {
     const producto = this.productoRepository.create({
       nombreProducto: dto.nombreProducto,
       nroLote: dto.nroLote,
       costo: dto.costo,
       precioVenta: dto.precioVenta,
     });
 
     return this.productoRepository.save(producto);
   }
 
   async actualizar(id: number, dto: UpdateProductoDto) {
     const producto = await this.productoRepository.findOne({
       where: { idProducto: id },
     });
 
     if (!producto) {
       throw new NotFoundException('Producto no encontrado');
     }
 
     Object.assign(producto, dto);
     return this.productoRepository.save(producto);
   }
 
   async listar() {
     return this.productoRepository.find({
       order: { idProducto: 'DESC' },
     });
   }
 
   async buscarPorId(id: number) {
     return this.productoRepository.findOne({
       where: { idProducto: id },
     });
   }
}
