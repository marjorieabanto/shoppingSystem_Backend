import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';

@Entity('venta_det')
export class VentaDetEntity {
    @PrimaryGeneratedColumn({ name: 'id_venta_det' })
    idVentaDet: number;

    @Column({ name: 'id_venta_cab' })
    idVentaCab: number;

    @Column({ name: 'id_producto' })
    idProducto: number;

    @Column()
    cantidad: number;

    @Column({ type: 'decimal', precision: 10, scale: 2 })
    precio: number;

    @Column({ type: 'decimal', precision: 10, scale: 2 })
    subtotal: number;

    @Column({ type: 'decimal', precision: 10, scale: 2 })
    igv: number;

    @Column({ type: 'decimal', precision: 10, scale: 2 })
    total: number;
}