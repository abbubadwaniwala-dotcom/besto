import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Icon } from "../components/Icon";
import { api } from "../lib/api";
import { useMutation } from "@tanstack/react-query";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.replace(/\/$/, "");
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export default function Login() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const verifySession = useMutation({ mutationFn: async ({ accessToken, refreshToken, expiresIn }: { accessToken: string; refreshToken: string | null; expiresIn: string }) => {
    const response = await fetch(`${supabaseUrl}/auth/v1/user`, { headers: { apikey: supabaseKey!, Authorization: `Bearer ${accessToken}` } });
    if (!response.ok) throw new Error("Google sign-in could not be verified.");
    const user = await response.json();
    const apiUser = await api<{ id: number }>("/users/sync", { method: "POST", body: JSON.stringify({ authId: user.id, email: user.email, name: user.user_metadata?.full_name ?? user.user_metadata?.name, avatarUrl: user.user_metadata?.avatar_url }) });
    return { accessToken, refreshToken, expiresIn, user, apiUser };
  }, onSuccess: ({ accessToken, refreshToken, expiresIn, user, apiUser }) => {
    localStorage.setItem("besto.supabase.session", JSON.stringify({ access_token: accessToken, refresh_token: refreshToken, expires_at: Date.now() + Number(expiresIn || 3600) * 1000, user, apiUserId: apiUser.id }));
    window.history.replaceState(null, "", window.location.pathname);
    navigate("/", { replace: true });
  }, onError: (reason) => setError(reason instanceof Error ? reason.message : "Sign-in failed.") });

  useEffect(() => {
    const params = new URLSearchParams(window.location.hash.slice(1));
    const accessToken = params.get("access_token");
    const oauthError = params.get("error_description") ?? params.get("error");
    if (oauthError) {
      setError(decodeURIComponent(oauthError.replaceAll("+", " ")));
      window.history.replaceState(null, "", window.location.pathname);
      return;
    }
    if (!accessToken || !supabaseUrl || !supabaseKey) return;

    verifySession.mutate({ accessToken, refreshToken: params.get("refresh_token"), expiresIn: params.get("expires_in") ?? "3600" });
  }, [navigate]);

  function signInWithGoogle() {
    setError("");
    if (!supabaseUrl || !supabaseKey) {
      setError(
        "Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to configure sign-in.",
      );
      return;
    }
    const redirectTo = `${window.location.origin}/login`;
    const authorizeUrl = new URL(`${supabaseUrl}/auth/v1/authorize`);
    authorizeUrl.searchParams.set("provider", "google");
    authorizeUrl.searchParams.set("redirect_to", redirectTo);
    authorizeUrl.searchParams.set("apikey", supabaseKey);
    window.location.assign(authorizeUrl.toString());
  }

  return (
    <main className="login-page">
      <section className="login-card panel">
        <Link to="/" className="login-brand">
          <span className="brand-mark">
            <Icon name="deployed_code" />
          </span>
          <strong>besto</strong>
        </Link>
        <div className="login-copy">
          <span className="overline">Welcome</span>
          <h1>Sign in to your workspace</h1>
          <p>Continue securely with your Google account.</p>
        </div>
        <button
          className="login-submit"
          type="button"
          onClick={signInWithGoogle}
          disabled={verifySession.isPending}
        >
          <Icon name="account_circle" />
          {verifySession.isPending ? "Signing in…" : "Continue with Google"}
        </button>
        {error && (
          <p className="login-error" role="alert">
            {error}
          </p>
        )}
        <small className="login-note">
          Google sign-in is managed by Supabase.
        </small>
      </section>
    </main>
  );
}
