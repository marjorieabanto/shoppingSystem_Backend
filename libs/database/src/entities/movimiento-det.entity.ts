import { Entity, PrimaryGeneratedColumn, Column} from 'typeorm';

@Entity('movimiento_det')
export class MovimientoDetEntity {
    @PrimaryGeneratedColumn({ name: 'id_movimiento_det' })
    idMovimientoDet: number;

    @Column({ name: 'id_movimiento_cab' })
    idMovimientoCab: number;

    @Column({ name: 'id_producto' })
    idProducto: number;

    @Column()
    cantidad: number;
}