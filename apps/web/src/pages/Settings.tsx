import { Icon } from "../components/Icon";
import { useAppStore } from "@besto/state";
import { api } from "../lib/api";
import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export default function Settings() {
  const [weekly, setWeekly] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const saved = useAppStore((state) => state.settingsSaved);
  const setSaved = useAppStore((state) => state.setSettingsSaved);
  const email = useAppStore((state) => state.emailUpdates);
  const setEmail = useAppStore((state) => state.setEmailUpdates);
  const compact = useAppStore((state) => state.compactCards);
  const setCompact = useAppStore((state) => state.setCompactCards);
  const session = JSON.parse(localStorage.getItem("besto.supabase.session") ?? "null");
  const queryClient = useQueryClient();
  const preferencesQuery = useQuery({ queryKey: ["account", "preferences", session?.apiUserId], enabled: Boolean(session?.apiUserId), queryFn: () => api<{ preferences?: { emailUpdates: boolean; weeklySummary: boolean; compactCards: boolean } | null }>(`/users/${session.apiUserId}`) });
  const saveMutation = useMutation({ mutationFn: (body: { emailUpdates: boolean; weeklySummary: boolean; compactCards: boolean; defaultLocation: string }) => api(`/users/${session.apiUserId}/preferences`, { method: "PATCH", body: JSON.stringify(body) }), onSuccess: async () => { setSaved(true); await queryClient.invalidateQueries({ queryKey: ["account", "preferences", session?.apiUserId] }); } });
  useEffect(() => {
    const preferences = preferencesQuery.data?.preferences;
    if (preferences) {
      if (!preferences) return;
      setEmail(preferences.emailUpdates);
      setWeekly(preferences.weeklySummary);
      setCompact(preferences.compactCards);
    } else if (preferencesQuery.isError) setSaveError("Could not load saved preferences.");
  }, [preferencesQuery.data, preferencesQuery.isError, setEmail, setCompact]);
  return (
    <div className="locator-page">
      <section className="locator-heading">
        <div className="locator-title">
          <div className="locator-kicker">
            <span>Workspace</span>
            <b>•</b> Preferences
          </div>
          <h1>Settings</h1>
          <p>Adjust how your retail workspace looks and keeps you informed.</p>
        </div>
      </section>
      <section className="settings-grid">
        <article className="panel settings-card">
          <div className="settings-title">
            <span className="metric-icon indigo">
              <Icon name="notifications" />
            </span>
            <div>
              <h2>Notifications</h2>
              <p>Choose what updates reach your inbox.</p>
            </div>
          </div>
          <SettingToggle
            title="Email updates"
            detail="Receive store and directory updates by email."
            checked={email}
            onChange={setEmail}
          />
          <SettingToggle
            title="Weekly summary"
            detail="Get a weekly overview of your workspace."
            checked={weekly}
            onChange={setWeekly}
          />
        </article>
        <article className="panel settings-card">
          <div className="settings-title">
            <span className="metric-icon blue">
              <Icon name="tune" />
            </span>
            <div>
              <h2>Display preferences</h2>
              <p>Set your default workspace experience.</p>
            </div>
          </div>
          <label className="settings-select">
            <span>Default location</span>
            <select defaultValue="Indore">
              <option>Indore</option>
              <option>Use device location</option>
            </select>
          </label>
          <SettingToggle
            title="Compact store cards"
            detail="Show more stores in the directory at once."
            checked={compact}
            onChange={setCompact}
          />
        </article>
      </section>
      <div className="settings-save">
        <span>
          {saveError || (saved ? "Your preferences are saved." : "Save your workspace preferences.")}
        </span>
        <button className="directions" disabled={saving} onClick={async () => {
          const session = JSON.parse(localStorage.getItem("besto.supabase.session") ?? "null");
          if (!session?.apiUserId) { setSaveError("Sign in again to save preferences to your account."); return; }
          setSaving(true); setSaveError("");
          try { await saveMutation.mutateAsync({ emailUpdates: email, weeklySummary: weekly, compactCards: compact, defaultLocation: "Indore" }); }
          catch (error) { setSaveError(error instanceof Error ? error.message : "Could not save preferences."); }
          finally { setSaving(false); }
        }}>
          <Icon name="save" />
          {saving ? "Saving…" : "Save preferences"}
        </button>
      </div>
    </div>
  );
}
function SettingToggle({
  title,
  detail,
  checked,
  onChange,
}: {
  title: string;
  detail: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="setting-toggle">
      <span>
        <strong>{title}</strong>
        <small>{detail}</small>
      </span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <i />
    </label>
  );
}
