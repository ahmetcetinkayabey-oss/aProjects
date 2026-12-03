/**
 * Yönetim paneli uçlarının hangi izinle açılacağı (tek yerde, varsayılan: reddet).
 * Eski tek yönetici belirteci her şeye erişir; kullanıcı belirteçleri yalnızca rolündeki izinle.
 * - 'ADMIN_TOKEN': yalnızca eski yönetici hesabının belirteci (parola değiştirme gibi hesaba özel işlemler)
 * - 'user:manage': yalnızca sistem yöneticisi rolü (e-posta ayarları, kod inceleme)
 */
export type AccessRule = 'ANY_SESSION' | 'ADMIN_TOKEN' | string;

/** `path`: örn. "admin/reservations/123" ya da "/api/admin/reservations?page=2". */
export function requiredAccess(path: string): AccessRule {
  const parts = path.replace(/^\/+/, '').split('?')[0].split('/');
  if (parts[0] === 'api') parts.shift();
  if (parts[0] !== 'admin') return 'user:manage';
  const area = parts[1] ?? '';
  switch (area) {
    case 'me':
      return 'ANY_SESSION';
    case 'password':
      return 'ADMIN_TOKEN';
    case 'reservations':
    case 'feedback':
    case 'stats':
      return 'booking:view_all';
    case 'facilities':
    case 'hotels':
    case 'news':
    case 'content':
    case 'media':
    case 'uploads':
    case 'forum':
      return 'service:manage';
    case 'ai':
      return parts[2] === 'text' ? 'service:manage' : 'user:manage';
    default:
      // mail-status, mail-settings, mail-test ve bilinmeyen her şey: yalnızca sistem yöneticisi.
      return 'user:manage';
  }
}
