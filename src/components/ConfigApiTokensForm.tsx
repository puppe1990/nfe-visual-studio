import { useEffect, useState } from "react";

import type { ApiToken } from "../domain/api-tokens";
import {
  createApiTokenFn,
  listApiTokensFn,
  revokeApiTokenFn,
} from "../fns/nfe-functions";
import { formatDateTime } from "../lib/invoice-labels";
import {
  ConfigFormField,
  type ConfigFormFeedback,
} from "./ConfigFormField";

export function ConfigApiTokensForm({
  feedback,
}: {
  feedback: ConfigFormFeedback;
}) {
  const { saving, setSaving, setError, setSuccess } = feedback;
  const [label, setLabel] = useState("");
  const [tokens, setTokens] = useState<ApiToken[]>([]);
  const [plaintext, setPlaintext] = useState<string | null>(null);

  async function reloadTokens() {
    const listed = await listApiTokensFn();
    if (!listed.ok) {
      setError(listed.error.message);
      return;
    }
    setTokens(listed.data.tokens);
  }

  useEffect(() => {
    void reloadTokens();
    // load once on mount; create/revoke refresh explicitly
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function onCreate(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(null);
    setPlaintext(null);
    const result = await createApiTokenFn({ data: { label } });
    setSaving(false);
    if (!result.ok) {
      setError(result.error.message);
      return;
    }
    setLabel("");
    setPlaintext(result.data.plaintext);
    setSuccess("Token criado. Copie agora — ele não aparece de novo.");
    await reloadTokens();
  }

  async function onRevoke(id: number) {
    setSaving(true);
    setError(null);
    setSuccess(null);
    const result = await revokeApiTokenFn({ data: { id } });
    setSaving(false);
    if (!result.ok) {
      setError(result.error.message);
      return;
    }
    setSuccess("Token revogado.");
    await reloadTokens();
  }

  async function onCopy() {
    if (!plaintext) return;
    await navigator.clipboard.writeText(plaintext);
    setSuccess("Token copiado.");
  }

  return (
    <section className="space-y-4 rounded-xl border border-border bg-card p-6">
      <h2 className="font-semibold">Tokens da API</h2>
      <p className="text-sm text-muted-foreground">
        Um token vale para esta empresa. Use no CLI (`NFE_TOKEN`) ou em{" "}
        <code className="text-xs">~/.config/nfe-facil/config.json</code>. O valor
        em texto só aparece na criação.
      </p>
      <form onSubmit={onCreate} className="grid gap-3 sm:grid-cols-2">
        <ConfigFormField label="Rótulo" value={label} onChange={setLabel} />
        <div className="flex items-end">
          <button
            type="submit"
            disabled={saving}
            className="h-10 rounded-md border border-border bg-secondary px-4 text-sm font-medium disabled:opacity-60"
          >
            Gerar token
          </button>
        </div>
      </form>

      {plaintext && (
        <div className="space-y-2 rounded-md border border-border bg-background p-3" role="status">
          <p className="text-xs text-muted-foreground">Token (só desta vez)</p>
          <code className="block break-all text-sm">{plaintext}</code>
          <button
            type="button"
            onClick={() => void onCopy()}
            className="h-9 rounded-md border border-border px-3 text-sm"
          >
            Copiar
          </button>
        </div>
      )}

      {tokens.length > 0 && (
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase text-muted-foreground">
              <th className="py-2">Rótulo</th>
              <th className="py-2">Criado</th>
              <th className="py-2" />
            </tr>
          </thead>
          <tbody>
            {tokens.map((row) => (
              <tr key={row.id} className="border-t border-border">
                <td className="py-2">{row.label || "—"}</td>
                <td className="py-2">{formatDateTime(row.createdAt)}</td>
                <td className="py-2 text-right">
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => void onRevoke(row.id)}
                    className="text-sm text-destructive disabled:opacity-60"
                  >
                    Revogar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
