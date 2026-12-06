import { Tr } from "@/components/i18n/Tr";
import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/site/PageIntro";
import { StructureDiagram } from "@/components/ui/StructureDiagram";
import { FRAMES } from "@/content/frames";
import { button } from "@/components/ui/styles";

export const metadata: Metadata = {
  title: "The method",
  description: "How six sentence structures let you build and change almost any English sentence.",
};

const CHANGES = [
  ["Polarity", "Positive, negative or question", "I work → I don't work → Do I work?"],
  ["Time", "Past, present or future", "I work → I worked → I will work"],
  ["Aspect", "Simple, in progress, completed", "I work → I am working → I have worked"],
  ["Attitude", "Ability, advice, obligation, possibility", "I work → I can work → I should work"],
  ["Focus", "Who acts, or what happens to something", "They built it → It was built"],
] as const;

export default function MethodPage() {
  return (
    <>
      <PageIntro title="Learn the structure, then change it">
        <p>
          <Tr>
            {
              "Most courses teach English as a long list of tenses and rules. 33English starts from a different idea: almost every English sentence is built on one of six structures. Once you can build a structure, you can change it in a small number of predictable ways."
            }
          </Tr>
        </p>
      </PageIntro>

      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-[1.75rem] font-bold tracking-[-0.02em]">
          <Tr>{"The six structures"}</Tr>
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {FRAMES.map((f) => (
            <article key={f.id} className={`${f.className} rounded-[var(--radius-card)] border border-line bg-surface p-6`}>
              <p className="text-f font-bold">
                <Tr>{"Frame"}</Tr> {f.number} · <Tr>{f.name}</Tr>
              </p>
              <h3 className="mt-1 text-xl font-bold">{f.pattern}</h3>
              <p className="mt-1 text-muted">
                <Tr>{f.question}</Tr>
              </p>
              <div className="mt-5">
                <StructureDiagram pattern={{ name: "Structure", slots: f.slots }} compact />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-[1.75rem] font-bold tracking-[-0.02em]">
              <Tr>{"Five ways every structure changes"}</Tr>
            </h2>
            <p className="mt-3 text-ink-2">
              <Tr>
                {
                  "Instead of learning twelve tenses as separate topics, you learn five kinds of change and apply them to any structure. The helper words — do, be, have, will, can — move and change; the structure stays the same."
                }
              </Tr>
            </p>
          </div>
          <dl className="divide-y divide-line border-y border-line">
            {CHANGES.map(([name, what, ex]) => (
              <div key={name} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr]">
                <dt className="font-bold">
                  <Tr>{name}</Tr>
                </dt>
                <dd>
                  <p className="text-ink-2">{what}</p>
                  <p className="specimen mt-1 text-lg">{ex}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-3xl px-4 sm:px-6">
        <h2 className="text-[1.75rem] font-bold tracking-[-0.02em]">
          <Tr>{"Why it works"}</Tr>
        </h2>
        <div className="mt-4 flex flex-col gap-4 text-ink-2">
          <p>
            <strong className="text-ink">
              <Tr>{"You build before you memorize."}</Tr>
            </strong>{" "}
            <Tr>
              {
                "Each lesson has you assemble sentences slot by slot. Understanding why the words go where they go is what lets you make new sentences you have never seen."
              }
            </Tr>
          </p>
          <p>
            <strong className="text-ink">
              <Tr>{"Everything connects."}</Tr>
            </strong>{" "}
            <Tr>
              {
                "The perfect tense is not a new topic; it is Structure 3 with a helper. The passive is a structure of its own, but it reuses the be you learned on Day 3. Every day names the structures it builds on."
              }
            </Tr>
          </p>
          <p>
            <strong className="text-ink">
              <Tr>{"Grammar serves conversation."}</Tr>
            </strong>{" "}
            <Tr>{"Every lesson ends in a real situation — ordering food, asking for directions, a job interview — using the structure you just learned."}</Tr>
          </p>
          <p>
            <strong className="text-ink">
              <Tr>{"Mistakes are information."}</Tr>
            </strong>{" "}
            <Tr>{"When you get something wrong, you see exactly what was different and why. That item comes back for review until it sticks."}</Tr>
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/lab" className={button("primary")}>
            <Tr>{"Try the Sentence Lab"}</Tr>
          </Link>
          <Link href="/curriculum" className={button("secondary")}>
            <Tr>{"See all 33 days"}</Tr>
          </Link>
        </div>
      </section>
    </>
  );
}
