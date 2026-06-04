import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('productos')
export class ProductoEntity {
    @PrimaryGeneratedColumn({ name: 'id_producto' })
  idProducto: number;

  @Column({ name: 'nombre_producto', length: 150 })
  nombreProducto: string;

  @Column({ name: 'nro_lote', length: 50 })
  nroLote: string;

  @Column({ name: 'fec_registro', type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  fecRegistro: Date;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  costo: number;

  @Column({ name: 'precio_venta', type: 'decimal', precision: 10, scale: 2 })
  precioVenta: number;
}