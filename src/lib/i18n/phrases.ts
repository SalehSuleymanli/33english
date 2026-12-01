import type { Lang } from "./index";
import AZ from "./phrases.az.json";
import RU from "./phrases.ru.json";

const TABLE: Record<"az" | "ru", Record<string, string>> = { az: AZ as Record<string, string>, ru: RU as Record<string, string> };

/** English interface text → Azerbaijani/Russian. Falls back to the English text when there is no translation. */
export function trPhrase(en: string, lang: Lang): string {
  if (lang === "en") return en;
  return TABLE[lang][en] ?? en;
}
