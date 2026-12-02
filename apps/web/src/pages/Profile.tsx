import { useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../components/Icon";
import { Avatar } from "../components/Avatar";
import { api } from "../lib/api";
import { useQuery } from "@tanstack/react-query";

type Session = {
  apiUserId?: number;
  user?: { email?: string; user_metadata?: { full_name?: string; name?: string; avatar_url?: string } };
};
type ProfileData = {
  name: string;
  email: string;
  role: string;
  avatarUrl?: string | null;
  preferences?: { defaultLocation: string } | null;
};

function readSession(): Session | null {
  try {
    return JSON.parse(localStorage.getItem("besto.supabase.session") ?? "null") as Session | null;
  } catch {
    return null;
  }
}

function fromSession(session: Session | null): ProfileData {
  return {
    name: session?.user?.user_metadata?.full_name ?? session?.user?.user_metadata?.name ?? session?.user?.email ?? "Workspace user",
    email: session?.user?.email ?? "",
    role: "member",
    avatarUrl: session?.user?.user_metadata?.avatar_url,
  };
}

export default function Profile() {
  const [session] = useState(readSession);
  const profileQuery = useQuery({ queryKey: ["account", "profile", session?.apiUserId], enabled: Boolean(session?.apiUserId), queryFn: () => api<ProfileData>(`/users/${session!.apiUserId}`) });
  const profile = { ...fromSession(session), ...(profileQuery.data ?? {}), avatarUrl: profileQuery.data?.avatarUrl ?? fromSession(session).avatarUrl };

  const name = profile.name || "Workspace user";
  return (
    <div className="locator-page">
      <section className="locator-heading">
        <div className="locator-title">
          <div className="locator-kicker"><span>Account</span><b>•</b> Your workspace identity</div>
          <h1>Profile</h1>
          <p>Personal details for your Besto workspace.</p>
        </div>
      </section>

      <section className="panel profile-card">
        <Avatar name={name} imageUrl={profile.avatarUrl} className="profile-avatar" />
        <div className="profile-info">
          <span className="overline">{profile.role === "admin" ? "Workspace administrator" : "Workspace member"}</span>
          <h2>{name}</h2>
          <p>{profile.email}</p>
          <span className="profile-status"><i /> Active account</span>
        </div>
        <Link className="directions profile-edit" to="/settings"><Icon name="edit" />Edit preferences</Link>
      </section>

      <section className="settings-grid">
        <article className="panel settings-card">
          <h2>Account details</h2>
          <dl className="profile-details">
            <div><dt>Full name</dt><dd>{name}</dd></div>
            <div><dt>Email address</dt><dd>{profile.email}</dd></div>
            <div><dt>Role</dt><dd>{profile.role}</dd></div>
            <div><dt>Primary location</dt><dd>{profile.preferences?.defaultLocation ?? "Indore, Madhya Pradesh"}</dd></div>
          </dl>
        </article>
        <article className="panel settings-card">
          <h2>Workspace access</h2>
          <p className="muted-copy">Your account can manage the local store directory, browse product categories, and update workspace preferences.</p>
          <Link to="/login" className="logout-link" onClick={() => localStorage.removeItem("besto.supabase.session")}><Icon name="logout" />Sign out</Link>
        </article>
      </section>
    </div>
  );
}
