import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SiteContent } from './site-content.entity.js';
import { UpsertContentDto } from './content.dto.js';

export type ContentMap = Record<string, { tr: string; en: string | null }>;
export type AdminContentMap = Record<
  string,
  { tr: string; en: string | null; published: boolean; draftTr: string | null; draftEn: string | null; hasDraft: boolean }
>;

@Injectable()
export class ContentService {
  constructor(
    @InjectRepository(SiteContent) private readonly repo: Repository<SiteContent>,
  ) {}

  /** Anahtar -> { tr, en } sözlüğü (site bu haritayı varsayılan metinlerin üstüne uygular). Taslaklar dahil değildir. */
  async asMap(): Promise<ContentMap> {
    const rows = (await this.repo.find()).filter((r) => r.published !== false);
    return Object.fromEntries(rows.map((r) => [r.key, { tr: r.tr, en: r.en ?? null }]));
  }

  /** Yönetim paneli için: yayındaki metin ve bekleyen taslak birlikte. */
  async asAdminMap(): Promise<AdminContentMap> {
    const rows = await this.repo.find();
    return Object.fromEntries(
      rows.map((r) => [
        r.key,
        {
          tr: r.tr,
          en: r.en ?? null,
          published: r.published !== false,
          draftTr: r.draftTr ?? null,
          draftEn: r.draftEn ?? null,
          hasDraft: r.draftTr != null || r.published === false,
        },
      ]),
    );
  }

  /**
   * Kaydeder. dto.draft true ise yayındaki metne dokunmadan taslak olarak saklar
   * (kayıt yoksa yalnızca taslaktan oluşan, yayında olmayan bir kayıt açılır). Aksi hâlde yayınlar ve taslağı temizler.
   */
  async upsert(key: string, dto: UpsertContentDto): Promise<SiteContent> {
    const tr = dto.tr.trim();
    const en = dto.en?.trim() ? dto.en.trim() : null;
    if (dto.draft) {
      const rows = await this.repo.find();
      const existing = rows.find((r) => r.key === key);
      if (existing && existing.published !== false) {
        return this.repo.save({ ...existing, draftTr: tr, draftEn: en });
      }
      return this.repo.save({ key, tr: '', en: null, published: false, draftTr: tr, draftEn: en });
    }
    return this.repo.save({ key, tr, en, published: true, draftTr: null, draftEn: null });
  }

  /** Yalnızca bekleyen taslağı siler; yayındaki metin kalır (yalnızca taslaktan oluşan kayıt tamamen silinir). */
  async discardDraft(key: string): Promise<void> {
    const rows = await this.repo.find();
    const existing = rows.find((r) => r.key === key);
    if (!existing || (existing.draftTr == null && existing.published !== false)) {
      throw new NotFoundException('Bu metnin taslağı yok.');
    }
    if (existing.published === false) {
      await this.repo.delete(key);
      return;
    }
    await this.repo.save({ ...existing, draftTr: null, draftEn: null });
  }

  /** Kaydı siler: site koddaki varsayılan metne döner. */
  async reset(key: string): Promise<void> {
    const result = await this.repo.delete(key);
    if (!result.affected) throw new NotFoundException('Bu metin zaten varsayılan.');
  }
}
