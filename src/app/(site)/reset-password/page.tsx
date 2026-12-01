import { Tr } from "@/components/i18n/Tr";
import type { Metadata } from "next";
import { NewPasswordForm } from "@/components/site/PasswordForms";

export const metadata: Metadata = {
  title: "Choose a new password",
  robots: { index: false },
};

export default function ResetPasswordPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
      <h1 className="text-[2rem] font-bold tracking-[-0.02em]">
        <Tr>{"Choose a new password"}</Tr>
      </h1>
      <p className="mt-2 mb-8 text-ink-2">
        <Tr>{"Make it at least 8 characters. You'll stay signed in after saving."}</Tr>
      </p>
      <NewPasswordForm />
    </div>
  );
}
