"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Field, Modal, Notice, PageHeading, btnGhost, btnPrimary, inputClass } from "@/components/admin/admin-ui";
import { adminFetch } from "@/lib/admin-api";

interface UserRow {
  id: string;
  email: string;
  fullName: string;
  phone: string | null;
  userType: string;
  status: "ACTIVE" | "DISABLED" | string;
  roles: string[];
  lastLoginAt: string | null;
  createdAt: string;
}

interface RoleRow {
  code: string;
  name: string;
  scope: "PERSONNEL" | "B2B" | "B2C";
  permissions: { code: string; description: string }[];
}

interface UserPage {
  items: UserRow[];
  total: number;
}

const emptyForm = { email: "", fullName: "", phone: "", password: "", roleCodes: [] as string[] };

export default function UsersPage() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [roles, setRoles] = useState<RoleRow[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState<UserRow | null>(null);
  const [editRoles, setEditRoles] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);

  const personnelRoles = roles.filter((r) => r.scope === "PERSONNEL");
  const roleName = (code: string) => roles.find((r) => r.code === code)?.name ?? code;

  const load = useCallback(() => {
    adminFetch<UserPage>(`/users?pageSize=100${query.trim() ? `&q=${encodeURIComponent(query.trim())}` : ""}`)
      .then((p) => setUsers(p.items))
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, [query]);

  useEffect(() => {
    adminFetch<RoleRow[]>("/users/roles")
      .then(setRoles)
      .catch((e: Error) => setError(e.message));
  }, []);
  useEffect(() => {
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
  }, [load]);

  const toggle = (list: string[], code: string) => (list.includes(code) ? list.filter((c) => c !== code) : [...list, code]);

  async function create(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await adminFetch("/users", {
        method: "POST",
        body: JSON.stringify({
          email: form.email.trim(),
          fullName: form.fullName.trim(),
          ...(form.phone.trim() ? { phone: form.phone.trim() } : {}),
          password: form.password,
          roleCodes: form.roleCodes,
        }),
      });
      setMessage(`${form.fullName} için hesap açıldı. Şifreyi kişiye güvenli bir yoldan iletin; kişi girişten sonra değiştirebilir.`);
      setCreating(false);
      setForm(emptyForm);
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Hesap açılamadı.");
    } finally {
      setBusy(false);
    }
  }

  async function saveRoles() {
    if (!editing) return;
    setBusy(true);
    setError("");
    try {
      await adminFetch(`/users/${editing.id}/roles`, { method: "PATCH", body: JSON.stringify({ roleCodes: editRoles }) });
      setMessage("Roller güncellendi.");
      setEditing(null);
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Roller güncellenemedi.");
    } finally {
      setBusy(false);
    }
  }

  async function setStatus(user: UserRow, status: "ACTIVE" | "DISABLED") {
    const verb = status === "DISABLED" ? "devre dışı bırakılsın" : "yeniden etkinleştirilsin";
    if (!window.confirm(`${user.fullName} hesabı ${verb} mı?`)) return;
    setError("");
    try {
      await adminFetch(`/users/${user.id}/status`, { method: "PATCH", body: JSON.stringify({ status }) });
      setMessage(status === "DISABLED" ? "Hesap devre dışı bırakıldı; açık oturumları kapandı." : "Hesap etkinleştirildi.");
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Durum değiştirilemedi.");
    }
  }

  return (
    <>
      <PageHeading
        title="Kullanıcılar ve Roller"
        subtitle="Personel hesapları açın ve rol verin. Personel, e-posta adresi ve şifresiyle bu panele girer; rolüne uygun bölümleri görür."
      />
      {error ? <Notice kind="error">{error}</Notice> : null}
      {message ? <Notice kind="success">{message}</Notice> : null}

      <div className="mb-space-md flex flex-wrap items-center gap-space-sm">
        <button type="button" className={btnPrimary} onClick={() => setCreating(true)}>
          Personel hesabı aç
        </button>
        <input
          className={`${inputClass} max-w-xs`}
          placeholder="Ad veya e-posta ara..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <span className="text-sm text-on-surface-variant">{users.length} hesap</span>
      </div>

      {loading ? <p className="text-on-surface-variant">Yükleniyor...</p> : null}
      {!loading && users.length === 0 ? (
        <p className="text-on-surface-variant">
          Henüz personel hesabı yok. Ana yönetici hesabı (kullanıcı adıyla giriş) bu listede görünmez ve her işleme yetkilidir.
        </p>
      ) : null}

      <ul className="space-y-space-sm">
        {users.map((u) => (
          <li key={u.id} className="flex flex-wrap items-center gap-space-md border border-surface-container-highest bg-white p-space-md">
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-on-surface">
                {u.fullName}{" "}
                {u.status !== "ACTIVE" ? (
                  <span className="ml-1 bg-red-100 px-1.5 text-xs font-bold text-red-900">Devre dışı</span>
                ) : null}
              </p>
              <p className="truncate text-sm text-on-surface-variant">{u.email}</p>
              <p className="mt-1 flex flex-wrap gap-1">
                {u.roles.length === 0 ? <span className="text-xs text-on-surface-variant">Rol yok</span> : null}
                {u.roles.map((r) => (
                  <span key={r} className="bg-surface-container px-1.5 py-0.5 text-xs font-semibold text-on-surface">
                    {roleName(r)}
                  </span>
                ))}
              </p>
              <p className="mt-1 text-xs text-on-surface-variant">
                Son giriş: {u.lastLoginAt ? new Date(u.lastLoginAt).toLocaleString("tr-TR") : "henüz girmedi"}
              </p>
            </div>
            <div className="flex gap-space-xs">
              <button
                type="button"
                className={btnGhost}
                onClick={() => {
                  setEditing(u);
                  setEditRoles(u.roles);
                }}
              >
                Rolleri düzenle
              </button>
              <button
                type="button"
                className={btnGhost}
                onClick={() => setStatus(u, u.status === "ACTIVE" ? "DISABLED" : "ACTIVE")}
              >
                {u.status === "ACTIVE" ? "Devre dışı bırak" : "Etkinleştir"}
              </button>
            </div>
          </li>
        ))}
      </ul>

      <section className="mt-space-xl border border-surface-container-highest bg-white">
        <header className="border-b border-surface-container bg-surface-container-low px-space-md py-space-md">
          <h2 className="font-headline-md text-lg font-bold text-on-surface">Roller ve izinleri</h2>
          <p className="text-sm text-on-surface-variant">
            Panelde menü ve işlemler izne göre açılır: rezervasyon talepleri ve geri bildirimler için “Tüm rezervasyonları görme”, içerik,
            tesis, otel, haber, medya ve forum için “Hizmet ve kaynak yönetimi”; kullanıcılar, e-posta ayarları ve kod inceleme yalnızca
            “Kullanıcı ve rol yönetimi” iznine sahip rollere açılır.
          </p>
        </header>
        <div className="divide-y divide-surface-container">
          {personnelRoles.map((r) => (
            <div key={r.code} className="px-space-md py-space-sm">
              <p className="font-semibold text-on-surface">{r.name}</p>
              <p className="text-sm text-on-surface-variant">{r.permissions.map((p) => p.description).join(" · ") || "İzin yok"}</p>
            </div>
          ))}
        </div>
      </section>

      {creating ? (
        <Modal title="Personel hesabı aç" onClose={() => setCreating(false)}>
          <form onSubmit={create} className="space-y-space-md">
            <Field label="Ad soyad">
              <input className={inputClass} value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} required minLength={2} />
            </Field>
            <Field label="E-posta (giriş adı)">
              <input className={inputClass} type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            </Field>
            <Field label="Telefon (isteğe bağlı)">
              <input className={inputClass} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </Field>
            <Field label="Geçici şifre (en az 10 karakter)">
              <input className={inputClass} type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required minLength={10} autoComplete="new-password" />
            </Field>
            <fieldset>
              <legend className="mb-1 font-label-caps text-label-caps text-on-surface-variant uppercase">Roller</legend>
              <div className="space-y-1">
                {personnelRoles.map((r) => (
                  <label key={r.code} className="flex items-start gap-2 text-sm">
                    <input
                      type="checkbox"
                      className="mt-1"
                      checked={form.roleCodes.includes(r.code)}
                      onChange={() => setForm({ ...form, roleCodes: toggle(form.roleCodes, r.code) })}
                    />
                    <span>
                      <span className="font-semibold">{r.name}</span>
                      <span className="block text-xs text-on-surface-variant">{r.permissions.map((p) => p.description).join(" · ")}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="flex justify-end gap-space-sm">
              <button type="button" className={btnGhost} onClick={() => setCreating(false)}>
                Vazgeç
              </button>
              <button type="submit" className={btnPrimary} disabled={busy || form.roleCodes.length === 0}>
                {busy ? "Açılıyor..." : "Hesabı aç"}
              </button>
            </div>
          </form>
        </Modal>
      ) : null}

      {editing ? (
        <Modal title={`${editing.fullName} · roller`} onClose={() => setEditing(null)}>
          <div className="space-y-space-md">
            <div className="space-y-1">
              {personnelRoles.map((r) => (
                <label key={r.code} className="flex items-start gap-2 text-sm">
                  <input type="checkbox" className="mt-1" checked={editRoles.includes(r.code)} onChange={() => setEditRoles(toggle(editRoles, r.code))} />
                  <span>
                    <span className="font-semibold">{r.name}</span>
                    <span className="block text-xs text-on-surface-variant">{r.permissions.map((p) => p.description).join(" · ")}</span>
                  </span>
                </label>
              ))}
            </div>
            <div className="flex justify-end gap-space-sm">
              <button type="button" className={btnGhost} onClick={() => setEditing(null)}>
                Vazgeç
              </button>
              <button type="button" className={btnPrimary} onClick={saveRoles} disabled={busy || editRoles.length === 0}>
                {busy ? "Kaydediliyor..." : "Kaydet"}
              </button>
            </div>
          </div>
        </Modal>
      ) : null}
    </>
  );
}
