import { Button } from "@besto/ui";
import { Icon } from "./Icon";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { Avatar } from "./Avatar";

type Session = {
  apiUserId?: number;
  user?: {
    email?: string;
    user_metadata?: { full_name?: string; name?: string; avatar_url?: string };
  };
};
type UserSummary = { name: string; avatarUrl?: string | null };

function readSession(): Session | null {
  try {
    return JSON.parse(
      localStorage.getItem("besto.supabase.session") ?? "null",
    ) as Session | null;
  } catch {
    return null;
  }
}

export function Navbar() {
  const [profile, setProfile] = useState<UserSummary>(() => {
    const session = readSession();
    return {
      name:
        session?.user?.user_metadata?.full_name ??
        session?.user?.user_metadata?.name ??
        session?.user?.email ??
        "Workspace user",
      avatarUrl: session?.user?.user_metadata?.avatar_url,
    };
  });

  useEffect(() => {
    const session = readSession();
    if (!session?.apiUserId) return;
    let active = true;
    void api<UserSummary>(`/users/${session.apiUserId}`)
      .then((user) => {
        if (active)
          setProfile((current) => ({
            name: user.name,
            avatarUrl: user.avatarUrl ?? current.avatarUrl,
          }));
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  return (
    <header className="topbar">
      <label className="search">
        <Icon name="search" />
        <input
          aria-label="Search commands and views"
          placeholder="Search commands, views..."
        />
        <kbd>⌘K</kbd>
      </label>
      <div className="top-actions">
        <Button className="icon-button" aria-label="Notifications">
          <Icon name="notifications" />
          <i />
        </Button>
        <Link className="user-menu" to="/profile" aria-label="Open profile">
          <Avatar
            name={profile.name}
            imageUrl={profile.avatarUrl}
            className="navbar-avatar"
          />
        </Link>
      </div>
    </header>
  );
}
