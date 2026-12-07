import "server-only";
import { getExercise } from "@/content/lessons";
import { challengeFromId } from "@/engine/challenges";
import type { Exercise } from "@/content/types";

/** What the learner was asked, and the model answer, for a stored exercise id. */
export function describeExercise(id: string): { prompt: string; model: string; day: number | null; frame: string | null } | null {
  if (id.startsWith("lab~")) {
    const c = challengeFromId(id);
    return c ? { prompt: `${c.instruction}: ${c.source}`, model: c.accept[0] ?? "", day: null, frame: null } : null;
  }
  const hit = getExercise(id);
  if (!hit) return null;
  const ex: Exercise = hit.exercise;
  let prompt = ex.prompt;
  let model = "";
  switch (ex.type) {
    case "choice":
      model = ex.options[ex.answer] ?? "";
      break;
    case "fill":
      prompt = ex.sentence;
      model = ex.accept[0] ?? "";
      break;
    case "transform":
      prompt = `${ex.instruction} ${ex.source}`;
      model = ex.accept[0] ?? "";
      break;
    case "correct":
      prompt = ex.wrong;
      model = ex.accept[0] ?? "";
      break;
    case "order":
      model = ex.tiles.join(" ");
      break;
    case "translate":
      prompt = ex.source;
      model = ex.accept[0] ?? "";
      break;
    case "listen":
      prompt = "🔊 " + ex.audioText;
      model = ex.accept[0] ?? "";
      break;
    case "speak":
      model = ex.target;
      break;
    case "reading":
      model = "";
      break;
  }
  return { prompt, model, day: hit.day, frame: ex.frame ?? null };
}
