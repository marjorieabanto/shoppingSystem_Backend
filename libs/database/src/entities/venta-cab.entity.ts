import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('venta_cab')
export class VentaCabEntity {
    @PrimaryGeneratedColumn({ name: 'id_venta_cab' })
    idVentaCab: number;

    @Column({
        name: 'fec_registro',
        type: 'datetime',
        default: () => 'CURRENT_TIMESTAMP',
    })
    fecRegistro: Date;

    @Column({ type: 'decimal', precision: 10, scale: 2 })
    subtotal: number;

    @Column({ type: 'decimal', precision: 10, scale: 2 })
    igv: number;

    @Column({ type: 'decimal', precision: 10, scale: 2 })
    total: number;
 }