import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

    @Entity('compra_cab')
    export class CompraCabEntity {
        @PrimaryGeneratedColumn({ name: 'id_compra_cab' })
        idCompraCab: number;

        @CreateDateColumn({ 
            name: 'fec_registro', 
            type: 'datetime',
            default: () => 'CURRENT_TIMESTAMP',
        })
        fecRegistro: Date;

        @Column({ type: 'decimal', precision: 10, scale: 2 })
        subTotal: number;

        @Column({ type: 'decimal', precision: 10, scale: 2 })
        igv: number;

        @Column({ type: 'decimal', precision: 10, scale: 2 })
        total: number;
    }