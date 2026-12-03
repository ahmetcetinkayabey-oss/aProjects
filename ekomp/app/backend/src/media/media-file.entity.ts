import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

/** Yönetim panelinden yüklenen görsellerin kaydı (medya kütüphanesi). */
@Entity('media_files')
export class MediaFile {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  /** Herkese açık adres (yerel /uploads/... veya Supabase Storage). */
  @Column({ type: 'varchar', length: 600 })
  url!: string;

  @Column({ type: 'varchar', length: 200 })
  name!: string;

  @Column({ type: 'varchar', length: 60 })
  mimeType!: string;

  @Column({ type: 'int' })
  size!: number;

  @CreateDateColumn()
  createdAt!: Date;
}
