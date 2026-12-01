import { Tr } from "@/components/i18n/Tr";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AuthForm } from "@/components/site/AuthForm";
import { LinkError } from "@/components/site/PasswordForms";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
      <h1 className="text-[2rem] font-bold tracking-[-0.02em]">
        <Tr>{"Sign in"}</Tr>
      </h1>
      <p className="mt-2 mb-8 text-ink-2">
        <Tr>{"Pick up where you left off, on any device."}</Tr>
      </p>
      <Suspense fallback={null}>
        <LinkError />
      </Suspense>
      <AuthForm mode="login" />
      <p className="mt-6 text-sm text-muted">
        <Tr>{"New here?"}</Tr>{" "}
        <Link href="/signup" className="font-bold text-ink underline underline-offset-4">
          <Tr>{"Create an account"}</Tr>
        </Link>
      </p>
    </div>
  );
}
