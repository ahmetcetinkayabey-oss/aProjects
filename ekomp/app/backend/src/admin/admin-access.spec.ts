import { describe, expect, it } from 'vitest';
import { requiredAccess } from './admin-access.js';

describe('requiredAccess', () => {
  it('uçları doğru izne bağlar', () => {
    expect(requiredAccess('admin/me')).toBe('ANY_SESSION');
    expect(requiredAccess('admin/password')).toBe('ADMIN_TOKEN');
    expect(requiredAccess('admin/reservations/abc')).toBe('booking:view_all');
    expect(requiredAccess('admin/feedback')).toBe('booking:view_all');
    expect(requiredAccess('admin/content/home.hero.title1/draft')).toBe('service:manage');
    expect(requiredAccess('admin/forum/participants')).toBe('service:manage');
    expect(requiredAccess('admin/uploads')).toBe('service:manage');
    expect(requiredAccess('admin/ai/text')).toBe('service:manage');
  });

  it('hassas ve bilinmeyen uçları yalnızca sistem yöneticisine bırakır', () => {
    expect(requiredAccess('admin/ai/review')).toBe('user:manage');
    expect(requiredAccess('admin/mail-settings')).toBe('user:manage');
    expect(requiredAccess('admin/mail-test')).toBe('user:manage');
    expect(requiredAccess('admin/yeni-bir-uc')).toBe('user:manage');
    expect(requiredAccess('baska/yer')).toBe('user:manage');
  });

  it('/api önekini ve sorgu dizesini yok sayar', () => {
    expect(requiredAccess('/api/admin/reservations?page=2')).toBe('booking:view_all');
  });
});
