import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';

@Entity('compra_det')
export class CompraDetEntity {
    @PrimaryGeneratedColumn({ name: 'id_compra_det' })
    idCompraDet: number;

    @Column({ name: 'id_compra_cab' })
    idCompraCab: number;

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