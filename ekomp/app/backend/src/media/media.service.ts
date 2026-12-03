import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { unlink } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { Repository } from 'typeorm';
import { UPLOAD_DIR } from '../admin/image-storage.js';
import { MediaFile } from './media-file.entity.js';

@Injectable()
export class MediaService {
  private readonly logger = new Logger(MediaService.name);

  constructor(
    @InjectRepository(MediaFile) private readonly repo: Repository<MediaFile>,
  ) {}

  record(input: { url: string; name: string; mimeType: string; size: number }): Promise<MediaFile> {
    const name = input.name.replace(/[\r\n]/g, ' ').slice(0, 200) || 'görsel';
    return this.repo.save(this.repo.create({ ...input, name }));
  }

  list(): Promise<MediaFile[]> {
    return this.repo.find({ order: { createdAt: 'DESC' } });
  }

  /** Kaydı ve depolanmış dosyayı siler. Dosya silinemezse kayıt yine de kalkar (günlüğe yazılır). */
  async remove(id: string): Promise<void> {
    const item = await this.repo.findOneBy({ id });
    if (!item) throw new NotFoundException('Görsel bulunamadı.');
    await this.deleteStored(item.url);
    await this.repo.delete(id);
  }

  private async deleteStored(url: string): Promise<void> {
    try {
      if (url.startsWith('/uploads/')) {
        await unlink(join(UPLOAD_DIR, basename(url)));
        return;
      }
      const base = process.env.SUPABASE_URL?.replace(/\/$/, '');
      const key = process.env.SUPABASE_SERVICE_KEY;
      const bucket = process.env.SUPABASE_BUCKET ?? 'uploads';
      const prefix = base ? `${base}/storage/v1/object/public/${bucket}/` : null;
      if (base && key && prefix && url.startsWith(prefix)) {
        const res = await fetch(`${base}/storage/v1/object/${bucket}/${basename(url)}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${key}` },
        });
        if (!res.ok) this.logger.warn(`Depodan silinemedi (${res.status}): ${url}`);
      }
    } catch (err) {
      this.logger.warn(`Dosya silinemedi: ${url} (${err instanceof Error ? err.message : String(err)})`);
    }
  }
}
