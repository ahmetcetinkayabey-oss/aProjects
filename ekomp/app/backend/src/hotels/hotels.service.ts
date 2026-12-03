import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HotelOverride } from './hotel-override.entity.js';

const SLUG = /^[a-z0-9][a-z0-9-]{0,78}$/;
/** Tek otel kaydı için üst sınır (karakter). */
const MAX_JSON = 200_000;

@Injectable()
export class HotelsService {
  constructor(@InjectRepository(HotelOverride) private readonly repo: Repository<HotelOverride>) {}

  /** slug -> otel nesnesi. Bozuk JSON'lu kayıt atlanır (site varsayılana döner). */
  async asMap(): Promise<Record<string, unknown>> {
    const rows = await this.repo.find();
    const out: Record<string, unknown> = {};
    for (const r of rows) {
      try {
        out[r.slug] = JSON.parse(r.data);
      } catch {
        /* atla */
      }
    }
    return out;
  }

  async upsert(slug: string, body: unknown): Promise<{ slug: string }> {
    if (!SLUG.test(slug)) throw new BadRequestException('Geçersiz otel adresi.');
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw new BadRequestException('Otel bilgisi geçersiz.');
    const hotel = body as Record<string, unknown>;
    if (typeof hotel.name !== 'string' || !hotel.name.trim()) throw new BadRequestException('Otel adı gerekli.');
    if (!Array.isArray(hotel.rooms) || !Array.isArray(hotel.amenities) || !Array.isArray(hotel.about)) {
      throw new BadRequestException('Otel bilgisi eksik.');
    }
    const data = JSON.stringify({ ...hotel, slug });
    if (data.length > MAX_JSON) throw new BadRequestException('Otel bilgisi çok uzun.');
    await this.repo.save({ slug, data });
    return { slug };
  }

  /** Kaydı siler: site koddaki varsayılan bilgiye döner. */
  async reset(slug: string): Promise<void> {
    const result = await this.repo.delete(slug);
    if (!result.affected) throw new NotFoundException('Bu otel zaten varsayılan.');
  }
}
