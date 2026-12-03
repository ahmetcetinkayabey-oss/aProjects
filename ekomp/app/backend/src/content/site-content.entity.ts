import { Column, Entity, PrimaryColumn, UpdateDateColumn } from 'typeorm';

/** Yönetim panelinden değiştirilen site metni. Kayıt yoksa sitede koddaki varsayılan metin gösterilir. */
@Entity('site_content')
export class SiteContent {
  @PrimaryColumn({ type: 'varchar', length: 120 })
  key!: string;

  @Column({ type: 'text' })
  tr!: string;

  @Column({ type: 'text', nullable: true })
  en?: string | null;

  /** false: yalnızca taslak var, sitede henüz yayında değil (tr/en boştur). */
  @Column({ default: true })
  published!: boolean;

  /** Yayındaki metnin üstünde bekleyen, henüz yayınlanmamış taslak. */
  @Column({ type: 'text', nullable: true })
  draftTr?: string | null;

  @Column({ type: 'text', nullable: true })
  draftEn?: string | null;

  @UpdateDateColumn()
  updatedAt!: Date;
}
