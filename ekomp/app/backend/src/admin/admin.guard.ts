import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Request } from 'express';
import { IdentityService, type Principal } from '../identity/identity.service.js';
import { verifyUserToken } from '../identity/user-token.js';
import { requiredAccess } from './admin-access.js';
import { AdminSessionService } from './admin-session.service.js';
import { verifyToken } from './admin-token.js';

export type AdminPrincipalRequest = Request & { adminUser?: string; principal?: Principal };

/**
 * Yönetim paneli koruması. İki oturum türü kabul edilir:
 * - eski yönetici belirteci: her şeye erişir (parola değişince kapanır);
 * - kullanıcı belirteci (rol/izin): yalnızca rolündeki izinlerin açtığı uçlara (bkz. admin-access.ts).
 */
@Injectable()
export class AdminGuard implements CanActivate {
  constructor(
    private readonly config: ConfigService,
    private readonly sessions: AdminSessionService,
    private readonly identity: IdentityService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AdminPrincipalRequest>();
    const header = request.headers.authorization ?? '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : '';
    const secret = this.config.getOrThrow<string>('ADMIN_TOKEN_SECRET');
    const fail = () => new UnauthorizedException('Oturum geçersiz veya süresi dolmuş.');
    if (!token) throw fail();

    const admin = verifyToken(token, secret);
    if (admin) {
      if (!(await this.sessions.isCurrent(admin.sub, admin.exp))) throw fail();
      request.adminUser = admin.sub;
      request.principal = { kind: 'admin', label: admin.sub, all: true, permissions: new Set() };
      return true;
    }

    const user = verifyUserToken(token, secret);
    const principal = user ? await this.identity.principalFor(user.sub, user.tv) : null;
    if (!principal) throw fail();
    const rule = requiredAccess(request.originalUrl ?? request.url ?? '');
    if (rule === 'ADMIN_TOKEN') {
      throw new ForbiddenException('Bu işlem yalnızca ana yönetici hesabıyla yapılabilir.');
    }
    if (rule !== 'ANY_SESSION' && !principal.permissions.has(rule)) {
      throw new ForbiddenException('Bu işlem için yetkiniz yok.');
    }
    request.adminUser = principal.label;
    request.principal = principal;
    return true;
  }
}
