import { Column, Entity, PrimaryColumn, UpdateDateColumn } from 'typeorm';

/**
 * Yönetim panelinde düzenlenen anlaşmalı otel bilgisi (tüm otel nesnesi JSON olarak).
 * Kayıt yoksa sitede frontend/src/lib/hotels.ts içindeki varsayılan bilgi gösterilir.
 */
@Entity('hotel_overrides')
export class HotelOverride {
  @PrimaryColumn({ type: 'varchar', length: 80 })
  slug!: string;

  @Column({ type: 'text' })
  data!: string;

  @UpdateDateColumn()
  updatedAt!: Date;
}
