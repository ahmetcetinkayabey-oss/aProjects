/** Yönetim panelinden gelen bağlantıyı yalnızca güvenli https adresiyse döndürür (javascript: vb. reddedilir). */
export function safeHttpsUrl(value: string | undefined | null): string | null {
  const v = value?.trim();
  if (!v) return null;
  try {
    const u = new URL(v);
    return u.protocol === "https:" ? u.toString() : null;
  } catch {
    return null;
  }
}

export const SOCIAL_KEYS = [
  { key: "site.social.instagram", label: "Instagram" },
  { key: "site.social.facebook", label: "Facebook" },
  { key: "site.social.youtube", label: "YouTube" },
  { key: "site.social.x", label: "X" },
] as const;
