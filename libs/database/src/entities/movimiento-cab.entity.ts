import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('movimiento_cab')
export class MovimientoCabEntity {
    @PrimaryGeneratedColumn({ name: 'id_movimiento_cab' })
    idMovimientoCab: number;

    @Column({
    name: 'fec_registro',
    type: 'datetime',
    default: () => 'CURRENT_TIMESTAMP',
    })
    fec_registro: Date;

    @Column({
        type: 'int',
        comment: '1 = Entrada, 2 = Salida',
        name: 'id_tipo_movimiento' ,
    })
    idTipoMovimiento: number;

    @Column({
        type: 'uuid',
        comment: 'References Id_CompraCab or Id_VentaCab depending on tipo movimiento',
        name: 'id_documento_origen' ,
    })
     idDocumentoOrigen: number;
}