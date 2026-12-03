import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { Repository } from 'typeorm';
import { describe, expect, it } from 'vitest';
import { HotelsService } from './hotels.service.js';
import type { HotelOverride } from './hotel-override.entity.js';

function fakeRepo() {
  const rows = new Map<string, HotelOverride>();
  const repo = {
    find: () => Promise.resolve([...rows.values()]),
    save: (row: HotelOverride) => {
      rows.set(row.slug, row);
      return Promise.resolve(row);
    },
    delete: (slug: string) => Promise.resolve({ affected: rows.delete(slug) ? 1 : 0 }),
  };
  return { repo: repo as unknown as Repository<HotelOverride>, rows };
}

const hotel = { name: 'Palan', rooms: [], amenities: [], about: [] };

describe('HotelsService', () => {
  it('oteli kaydeder, slug alanını URL adresine eşitler ve haritada döndürür', async () => {
    const { repo } = fakeRepo();
    const service = new HotelsService(repo);
    await service.upsert('palan-hotel', { ...hotel, slug: 'baska' });
    expect(await service.asMap()).toEqual({ 'palan-hotel': { ...hotel, slug: 'palan-hotel' } });
  });

  it('ATF kategorisi (category) kayıtta korunur', async () => {
    const service = new HotelsService(fakeRepo().repo);
    await service.upsert('polat-erzurum-resort', { ...hotel, category: 'both' });
    expect((await service.asMap())['polat-erzurum-resort']).toMatchObject({ category: 'both' });
  });

  it('geçersiz adres, ad ya da eksik liste alanını reddeder', async () => {
    const service = new HotelsService(fakeRepo().repo);
    await expect(service.upsert('../x', hotel)).rejects.toBeInstanceOf(BadRequestException);
    await expect(service.upsert('palan', { ...hotel, name: '  ' })).rejects.toBeInstanceOf(BadRequestException);
    await expect(service.upsert('palan', { name: 'x' })).rejects.toBeInstanceOf(BadRequestException);
    await expect(service.upsert('palan', [])).rejects.toBeInstanceOf(BadRequestException);
  });

  it('çok büyük kaydı reddeder', async () => {
    const service = new HotelsService(fakeRepo().repo);
    await expect(service.upsert('palan', { ...hotel, about: ['x'.repeat(250_000)] })).rejects.toBeInstanceOf(BadRequestException);
  });

  it('bozuk JSON kaydını atlar; sıfırlama kayıt yoksa 404 verir', async () => {
    const { repo, rows } = fakeRepo();
    rows.set('bozuk', { slug: 'bozuk', data: '{', updatedAt: new Date() });
    const service = new HotelsService(repo);
    expect(await service.asMap()).toEqual({});
    await service.reset('bozuk');
    await expect(service.reset('bozuk')).rejects.toBeInstanceOf(NotFoundException);
  });
});
