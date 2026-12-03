import { NotFoundException } from '@nestjs/common';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Repository } from 'typeorm';
import { describe, expect, it } from 'vitest';
import { UPLOAD_DIR } from '../admin/image-storage.js';
import { MediaService } from './media.service.js';
import type { MediaFile } from './media-file.entity.js';

function fakeRepo() {
  const rows = new Map<string, MediaFile>();
  let n = 0;
  const repo = {
    create: (v: Partial<MediaFile>) => v as MediaFile,
    save: (v: MediaFile) => {
      const row = { ...v, id: `id${++n}`, createdAt: new Date(n) } as MediaFile;
      rows.set(row.id, row);
      return Promise.resolve(row);
    },
    find: () => Promise.resolve([...rows.values()].reverse()),
    findOneBy: ({ id }: { id: string }) => Promise.resolve(rows.get(id) ?? null),
    delete: (id: string) => Promise.resolve({ affected: rows.delete(id) ? 1 : 0 }),
  };
  return repo as unknown as Repository<MediaFile>;
}

describe('MediaService', () => {
  it('kaydeder, en yeniyi başa listeler ve satır sonlarını addan temizler', async () => {
    const s = new MediaService(fakeRepo());
    await s.record({ url: '/uploads/a.jpg', name: 'a\r\nb.jpg', mimeType: 'image/jpeg', size: 10 });
    await s.record({ url: '/uploads/b.jpg', name: 'b.jpg', mimeType: 'image/jpeg', size: 20 });
    const list = await s.list();
    expect(list.map((i) => i.url)).toEqual(['/uploads/b.jpg', '/uploads/a.jpg']);
    expect(list[1].name).toBe('a  b.jpg');
  });

  it('silince yerel dosya ve kayıt kalkar; olmayan kayıtta 404', async () => {
    const s = new MediaService(fakeRepo());
    mkdirSync(UPLOAD_DIR, { recursive: true });
    const file = join(UPLOAD_DIR, 'media-spec-test.jpg');
    writeFileSync(file, 'x');
    const item = await s.record({
      url: '/uploads/media-spec-test.jpg',
      name: 't.jpg',
      mimeType: 'image/jpeg',
      size: 1,
    });
    await s.remove(item.id);
    expect(existsSync(file)).toBe(false);
    expect(await s.list()).toEqual([]);
    await expect(s.remove('yok')).rejects.toBeInstanceOf(NotFoundException);
  });
});
