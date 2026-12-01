import { Tr } from "@/components/i18n/Tr";
export function LegalDraftNotice() {
  return (
    <p className="mb-8 rounded-xl border border-warn/40 bg-surface p-4 text-sm text-ink-2">
      <strong className="text-ink">
        <Tr>{"Draft for review."}</Tr>
      </strong>{" "}
      <Tr>
        {
          "This page is a starting point written for 33English's actual data practices. Have it reviewed by a qualified lawyer for the countries you operate in before launch."
        }
      </Tr>
    </p>
  );
}
