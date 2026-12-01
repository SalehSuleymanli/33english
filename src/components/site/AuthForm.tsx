"use client";
import { Tr } from "@/components/i18n/Tr";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { getBrowserSupabase } from "@/lib/supabase/client";
import { button } from "@/components/ui/styles";
import { useLearner } from "@/lib/learner/store";
import { track } from "@/lib/analytics/client";
import { langOf } from "@/lib/i18n";

type Mode = "login" | "signup";

export function AuthForm({ mode }: { mode: Mode }) {
  const sb = getBrowserSupabase();
  const router = useRouter();
  const { state } = useLearner();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [useLink, setUseLink] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState<string | null>(null);
  const hasGuestProgress = Object.keys(state.lessons).length > 0 || state.attempts.length > 0;

  if (!sb) {
    return (
      <div className="rounded-[var(--radius-card)] border border-line bg-surface p-6">
        <h2 className="font-bold">
          <Tr>{"Accounts aren't switched on yet"}</Tr>
        </h2>
        <p className="mt-2 text-ink-2">
          <Tr>{"This copy of 33English isn't connected to an account service yet. You can still learn: your progress is saved on this device."}</Tr>
        </p>
        <Link href="/today" className={`${button("primary")} mt-5`}>
          <Tr>{"Continue without an account"}</Tr>
        </Link>
      </div>
    );
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!sb) return;
    setBusy(true);
    setError(null);
    const redirect = `${window.location.origin}/auth/callback?next=/today`;
    try {
      if (useLink) {
        const { error } = await sb.auth.signInWithOtp({
          email,
          options: {
            emailRedirectTo: redirect,
            shouldCreateUser: mode === "signup",
            data: {
              ...(name ? { display_name: name } : {}),
              lang: langOf(state.profile.nativeLanguage),
            },
          },
        });
        if (error) throw error;
        setSent(`We sent a sign-in link to ${email}. Open it on this device to continue.`);
      } else if (mode === "signup") {
        const { data, error } = await sb.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: redirect,
            data: {
              display_name: name,
              lang: langOf(state.profile.nativeLanguage),
            },
          },
        });
        if (error) throw error;
        // Supabase answers an existing address with a user that has no identities (and sends no email)
        if (data.user && !data.session && (data.user.identities?.length ?? 0) === 0) {
          setError("exists");
          return;
        }
        track("signup");
        if (data.session) router.push("/today");
        else setSent(`Check ${email} to confirm your account. Then sign in.`);
      } else {
        const { error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.push("/today");
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Something went wrong.";
      setError(friendly(msg));
    } finally {
      setBusy(false);
    }
  }

  if (sent)
    return (
      <div role="status" className="rounded-[var(--radius-card)] border border-line bg-surface p-6">
        <h2 className="font-bold">
          <Tr>{"Check your email"}</Tr>
        </h2>
        <p className="mt-2 text-ink-2">{sent}</p>
      </div>
    );

  const field =
    "mt-1 h-12 w-full rounded-xl border border-line-strong bg-surface px-4 text-base outline-none focus:border-focus focus:ring-2 focus:ring-focus/30";
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate={false}>
      {mode === "signup" && hasGuestProgress && (
        <p className="rounded-xl bg-surface-2 p-3 text-sm text-ink-2">
          <Tr>{"Your progress on this device will be added to your new account."}</Tr>
        </p>
      )}
      {mode === "signup" && (
        <label className="block">
          <span className="text-sm font-bold">
            <Tr>{"Name (optional)"}</Tr>
          </span>
          <input className={field} value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" maxLength={80} />
        </label>
      )}
      <label className="block">
        <span className="text-sm font-bold">
          <Tr>{"Email"}</Tr>
        </span>
        <input className={field} type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
      </label>
      {!useLink && (
        <label className="block">
          <span className="text-sm font-bold">
            <Tr>{"Password"}</Tr>
          </span>
          <input
            className={field}
            type="password"
            required
            minLength={mode === "signup" ? 8 : undefined}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
          />
          {mode === "signup" && (
            <span className="mt-1 block text-xs text-muted">
              <Tr>{"At least 8 characters."}</Tr>
            </span>
          )}
        </label>
      )}
      {error === "exists" ? (
        <div role="alert" className="rounded-xl bg-surface-2 p-4 text-sm">
          <p className="font-bold">
            <Tr>{"This email already has an account."}</Tr>
          </p>
          <p className="mt-1 text-ink-2">
            <Link href="/login" className="font-bold text-accent underline">
              <Tr>{"Sign in"}</Tr>
            </Link>{" "}
            <Tr>{"or"}</Tr>{" "}
            <Link href="/forgot-password" className="font-bold text-accent underline">
              <Tr>{"reset your password"}</Tr>
            </Link>
            .
          </p>
        </div>
      ) : (
        error && (
          <p role="alert" className="text-sm text-bad">
            {error}
          </p>
        )
      )}
      <button type="submit" disabled={busy} className={button("primary", "lg")}>
        {busy ? (
          <Tr>{"Please wait…"}</Tr>
        ) : useLink ? (
          <Tr>{"Email me a sign-in link"}</Tr>
        ) : mode === "signup" ? (
          <Tr>{"Create account"}</Tr>
        ) : (
          <Tr>{"Sign in"}</Tr>
        )}
      </button>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button type="button" onClick={() => setUseLink((v) => !v)} className="text-sm font-bold text-muted underline-offset-4 hover:text-ink hover:underline">
          {useLink ? <Tr>{"Use a password instead"}</Tr> : <Tr>{"Use an email link instead"}</Tr>}
        </button>
        {mode === "login" && !useLink && (
          <Link href="/forgot-password" className="text-sm font-bold text-muted underline-offset-4 hover:text-ink hover:underline">
            <Tr>{"Forgot password?"}</Tr>
          </Link>
        )}
      </div>
    </form>
  );
}

function friendly(msg: string) {
  if (/invalid login/i.test(msg)) return "That email and password don't match. Check them, or use an email link instead.";
  if (/already registered/i.test(msg)) return "An account with this email already exists. Sign in instead.";
  if (/rate limit/i.test(msg)) return "Too many attempts. Wait a minute and try again.";
  if (/email not confirmed/i.test(msg)) return "Please confirm your email first — check your inbox (and spam folder) for our message.";
  if (/password should be|at least/i.test(msg)) return "Please choose a stronger password (at least 8 characters).";
  return msg;
}
