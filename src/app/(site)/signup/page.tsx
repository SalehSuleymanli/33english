import { Tr } from "@/components/i18n/Tr";
import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/site/AuthForm";

export const metadata: Metadata = { title: "Create account" };

export default function SignupPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
      <h1 className="text-[2rem] font-bold tracking-[-0.02em]">
        <Tr>{"Create your account"}</Tr>
      </h1>
      <p className="mt-2 mb-8 text-ink-2">
        <Tr>{"Free. Keeps your progress safe and lets you learn on any device."}</Tr>
      </p>
      <AuthForm mode="signup" />
      <p className="mt-6 text-sm text-muted">
        <Tr>{"Already have an account?"}</Tr>{" "}
        <Link href="/login" className="font-bold text-ink underline underline-offset-4">
          <Tr>{"Sign in"}</Tr>
        </Link>
        <Tr>{". By creating an account you agree to the"}</Tr>{" "}
        <Link href="/terms" className="underline">
          <Tr>{"terms"}</Tr>
        </Link>{" "}
        <Tr>{"and"}</Tr>{" "}
        <Link href="/privacy" className="underline">
          <Tr>{"privacy policy"}</Tr>
        </Link>
        .
      </p>
    </div>
  );
}
