"""Course rebuild v3: Day N = topic N of the founder's syllabus (approved plan, 30 Nov 2026).

Reads the v2 lessons snapshot in /tmp/cur/lessons and writes src/content/lessons/dayNN.ts.
"""
import sys
sys.path.insert(0, "scripts")
from lessonkit import parse, items, write, reid, js

SRC = "/tmp/cur/lessons/day{:02d}.ts"
OUT = "src/content/lessons/day{:02d}.ts"
L = {d: parse(SRC.format(d)) for d in range(1, 34)}


def it(d, key):
    return items(L[d][key])


def stage(d):
    return "foundation" if d <= 5 else "expansion" if d <= 10 else "combination" if d <= 16 else "communication" if d <= 27 else "application"


def renumber(day, elems, kind):
    return [reid(e, f"d{day:02d}-{kind}{i + 1:02d}") for i, e in enumerate(elems)]


def build(day, base, **over):
    """base = source day whose fields are copied; over = replaced fields."""
    f = dict(L[base]) if base else {}
    f.update(over)
    f["day"] = str(day)
    f["stage"] = js(stage(day))
    pr = f["practice"] if isinstance(f["practice"], list) else items(f["practice"])
    rv = f["review"] if isinstance(f["review"], list) else items(f["review"])
    f["practice"] = renumber(day, pr, "p")
    f["review"] = renumber(day, rv, "r")
    for k in ("title", "objective", "builds_on", "outcome"):
        if k in over and not over[k].startswith('"'):
            f[k] = js(over[k])
    write(OUT.format(day), day, f)


# ---------- Days 1-4: merged foundation days ----------
build(
    1, 1,
    title="There is / there are",
    objective="Say that something exists — now, in the past and in the future — and ask and deny it.",
    builds_on="Topic 1 of the syllabus. This is where the journey starts: before you can describe what people do, you say what is there.",
    outcome="Describe a room, a street or an event in the present, past and future.",
    minutes="30",
    explanation=[
        js("**There is / are** = something exists somewhere: There **is** a phone on the table. One thing → **is**, many things → **are**."),
        js("Past → **there was / were**. Future → **there will be** (always will be, for one or many): There **will be** a test tomorrow."),
        js("Question: put **is / was / will** first: **Is there** a bank near here? **Were there** many people? **Will there be** food? Negative: **not** or **no**: There **is no** milk. There **weren't** any taxis."),
        js("With **to + verb** = something to do: There is **no need to** do this. There is **no reason to** play football."),
        js("Three extras for speaking: **verb-ing + noun** (a flying car), **for you** vs **to play** (a gift for you / a ball to play with), and **the boy you told me about** (the boy that you mentioned)."),
    ],
    patterns=it(1, "patterns")[:1] + it(2, "patterns")[:2],
    examples=it(1, "examples")[:3] + it(2, "examples")[:3] + [
        '{ en: "There is no need to do this.", note: "**no need to** + verb." }',
        '{ en: "There are flying cars at the airport.", note: "**flying car** = verb-ing + noun (original notes)." }',
        '{ en: "There is a gift for you.", note: "**for** + person." }',
        '{ en: "There is the boy you told me about.", note: "the boy (that) you told me about = the boy you mentioned." }',
    ],
    forms=it(1, "forms")[:1] + it(2, "forms")[:2],
    mistakes=it(1, "mistakes")[:3] + it(2, "mistakes")[:2] + [
        '{ wrong: "There is not reason to play football.", right: "There is no reason to play football.", why: "Before a noun, the negative is **no**." }',
    ],
    guided=L[1]["guided"],
    practice=it(1, "practice")[:6] + it(2, "practice")[:6] + [
        '{ id: "x", type: "choice", prompt: "Choose the correct sentence.", options: ["There is no need to call him.", "There is no need call him.", "There is not need to call him."], answer: 0, explanation: "**no need to** + verb.", skill: "form" }',
        '{ id: "x", type: "fill", prompt: "Complete with for or to.", sentence: "There is a present ___ you on the table.", accept: ["for"], traps: [{ text: "to", feedback: "A person → for you." }], explanation: "**for** + person; **to** + verb.", skill: "vocabulary" }',
    ],
    vocabulary=it(1, "vocabulary")[:3] + it(2, "vocabulary")[:3],
    dialogue=L[2]["dialogue"],
    review=it(1, "review")[:3] + it(2, "review")[:3],
)

build(
    2, 3,
    title="I am, I was, I will be",
    objective="Say who, what, where and how someone or something is — now, before and later.",
    builds_on="Topic 2 of the syllabus: subject + to be. No action yet — just what someone or something is.",
    outcome="Introduce yourself and describe people and places in any time.",
    minutes="30",
    explanation=[
        js("**to be** = am / is / are now: I **am** tired. She **is** at home. They **are** students. I → am, he / she / it → is, you / we / they → are."),
        js("Past: **was / were** (I, he, she, it → was; you, we, they → were): I **was** tired yesterday."),
        js("Future: **will be** for everyone: I **will be** at work tomorrow."),
        js("Question: be goes first — **Are** you tired? **Were** you at home? **Will** you **be** there? Negative: add **not** — I am **not**, she was**n't**, we **won't be**."),
    ],
    patterns=it(3, "patterns")[:2] + it(4, "patterns")[:1],
    examples=it(3, "examples")[:4] + it(4, "examples")[:4],
    forms=it(3, "forms")[:2] + it(4, "forms")[:2],
    mistakes=it(3, "mistakes")[:3] + it(4, "mistakes")[:2],
    guided=L[3]["guided"],
    practice=it(3, "practice")[:6] + it(4, "practice")[:6],
    vocabulary=it(3, "vocabulary")[:3] + it(4, "vocabulary")[:3],
    dialogue=L[4]["dialogue"],
    review=it(3, "review")[:3] + it(4, "review")[:3],
)

build(
    3, 5,
    title="I do, I am doing, I did, I was doing, I will do",
    objective="Talk about actions: usually (simple) or right now (continuous) — in the present, past and future.",
    builds_on="Topic 3 of the syllabus: subject + verb. Two kinds are taught: simple (usually, in general) and continuous (in progress right now).",
    outcome="Talk about your routine, what's happening now, what you did and what you will do.",
    minutes="40",
    explanation=[
        js("If the action happens **usually / in general** → simple: I **play** football. If it is **happening right now** → to be + verb-ing: I **am playing** football."),
        js("Present: I **do** / I **am doing**. Past: I **did** / I **was doing**. Future: I **will do** / I **will be doing**."),
        js("Questions and negatives of the simple form use **do / does / did**: **Do** you play? He **doesn't** play. **Did** you play? I **didn't** play. Future: **Will** you play? I **won't** play."),
        js("Continuous questions put **be** first: **Are** you playing? **Was** he playing? **Will** you **be** playing? Negative: I'm **not** playing."),
        js("He / she / it in the present simple adds **-s**: he play**s**, she work**s**. After did, do and does the verb has no -s and no -ed."),
    ],
    patterns=it(5, "patterns")[:1] + it(6, "patterns")[:1] + it(7, "patterns")[:1],
    examples=it(5, "examples")[:3] + it(6, "examples")[:3] + it(7, "examples")[:3],
    forms=it(5, "forms")[:2] + it(6, "forms")[:1] + it(7, "forms")[:2],
    mistakes=it(5, "mistakes")[:2] + it(6, "mistakes")[:2] + it(7, "mistakes")[:2],
    guided=L[7]["guided"],
    practice=it(5, "practice")[:4] + it(6, "practice")[:4] + it(7, "practice")[:5],
    vocabulary=it(5, "vocabulary")[:2] + it(6, "vocabulary")[:2] + it(7, "vocabulary")[:2],
    dialogue=L[7]["dialogue"],
    review=it(5, "review")[:2] + it(6, "review")[:2] + it(7, "review")[:2],
)

build(
    4, 8,
    title="Must, have to, should · can, be able to",
    objective="Say what you must, have to or should do, and what you can, could or will be able to do.",
    builds_on="Topic 4 of the syllabus: subject + modal verb + verb. After every modal the verb stays in its base form.",
    outcome="Give advice, talk about rules, and say what you can and can't do.",
    minutes="35",
    explanation=[
        js("**must** = strong need: I **must** go. **have to** = the situation makes it necessary: I **have to** work tomorrow. **gotta** = have got to, spoken English. **should** = advice: You **should** rest."),
        js("**can** = ability now, **could** = ability in the past: I **can** swim. I **could** swim when I was five."),
        js("**be able to** works in every time: I **am / was / will be able to** help. Can has no future form, so the future is **will be able to**."),
        js("Questions: modal first — **Should** I buy it? **Can** you help? **Were** you **able to** finish? Negatives: **shouldn't, can't, couldn't, wasn't able to, won't be able to**."),
        js("After a modal: base verb, no **to**, no **-s**: He **must go** (not must to go, not musts)."),
    ],
    patterns=it(8, "patterns")[:1] + it(9, "patterns")[:2],
    examples=it(9, "examples")[:4] + it(8, "examples")[:4],
    forms=it(9, "forms")[:2] + it(8, "forms")[:2],
    mistakes=it(9, "mistakes")[:3] + it(8, "mistakes")[:3],
    guided=L[9]["guided"],
    practice=it(9, "practice")[:6] + it(8, "practice")[:6],
    vocabulary=it(9, "vocabulary")[:3] + it(8, "vocabulary")[:3],
    dialogue=L[9]["dialogue"],
    review=it(9, "review")[:3] + it(8, "review")[:3],
)

# ---------- one-to-one moves (topic unchanged) ----------
MOVES = {5: 10, 6: 11, 7: 12, 8: 13, 10: 15, 11: 16, 12: 17, 13: 18, 14: 19, 15: 20,
         17: 21, 18: 22, 19: 23, 20: 24, 21: 25, 28: 29, 29: 30, 31: 31, 32: 32, 33: 33}
for new, old in MOVES.items():
    build(new, old)

print("part 1 done")

# ---------- Part 2: days built from parts of v2 lessons + new items ----------
from lessonkit import obj, guided, dialogue, pattern

C = lambda **k: obj(**k)  # exercise / example literal

# Day 9 — as … as  (from v2 Day 14, first half)
d14p, d14r = it(14, "practice"), it(14, "review")
build(
    9, 14,
    title="As … as",
    objective="Say that two people or things are equal — or not — with as … as.",
    builds_on="Topic 9 of the syllabus. Day 7 compared with -er and the most; today you show that two things are the same.",
    outcome="Compare people, prices and places as equal or not equal.",
    minutes="20",
    explanation=[js(x) for x in [
        "**as + adjective + as** = equal: He is **as smart as** Tofig. The first part is the quality, the second part is who or what you compare with.",
        "The second part can be a whole sentence: He is **as smart as Tofig thinks**.",
        "**not as … as** = less: The bus is**n't as fast as** the train (= the train is faster).",
        "Make it precise with **just** (exactly), **almost / nearly**, or **twice / three times**: It's **twice as expensive as** the other one.",
    ]],
    examples=it(14, "examples")[:5] + [
        C(en="He is as smart as Tofig thinks.", note="as … as + a sentence (original notes)."),
        C(en="I'm not as tall as my brother.", note="**not as … as** = less tall."),
        C(en="Please call me as soon as possible.", note="Fixed phrase: **as soon as possible**."),
    ],
    forms=[],
    mistakes=it(14, "mistakes")[:3] + [C(wrong="He is as smart than Tofig.", right="He is as smart as Tofig.", why="**as … as**, never as … than.")],
    practice=[d14p[i] for i in (0, 1, 4, 5, 6, 7, 8, 10)] + [
        C(id="x", type="fill", prompt="Complete.", sentence="This phone is as cheap ___ a pen.", accept=["as"], traps=[{"text": "than", "feedback": "as … as, not as … than."}], explanation="**as** cheap **as**.", skill="form"),
        C(id="x", type="translate", **{"from": "az"}, prompt="Translate into English.", source="O, Tofiq qədər ağıllıdır.", accept=["He is as smart as Tofig.", "He is as smart as Tofiq.", "She is as smart as Tofig.", "She is as smart as Tofiq."], explanation="'qədər' → **as … as**.", skill="writing"),
    ],
    vocabulary=[it(14, "vocabulary")[i] for i in (1, 2, 3)] + [
        C(term="as soon as possible", meaning="very quickly, at the first chance", example="Reply as soon as possible."),
        C(term="as usual", meaning="like always", example="As usual, he was late."),
    ],
    dialogue=dialogue("Two phones", "Kamran helps his mum choose a new phone.", [
        ("Mum", "Is this phone as good as the expensive one?"),
        ("Kamran", "Almost. The camera isn't as good, but the battery is just as strong."),
        ("Mum", "And is it as fast?"),
        ("Kamran", "Nearly as fast. And the other one is twice as expensive."),
        ("Mum", "Then this one is good enough for me."),
    ], ["as good as", "isn't as good", "just as strong", "as fast", "Nearly as fast", "twice as expensive"]),
    review=[d14r[i] for i in (1, 2, 4)] + [
        C(id="x", type="choice", prompt="'The bus isn't as fast as the train.' Which is faster?", options=["The bus", "The train", "They are the same"], answer=1, explanation="**not as … as** = less. The train is faster.", skill="meaning"),
        C(id="x", type="order", prompt="Put the words in order.", tiles=["She", "is", "as", "tall", "as", "her", "mother."], explanation="as + adjective + as.", skill="word-order"),
    ],
)

# Day 16 — What is the difference? (from v2 Day 14, second half)
build(
    16, 14,
    frame=None,
    title="What is the difference? What makes it different?",
    objective="Ask about and explain differences between people, things and ideas.",
    builds_on="Topic 16 of the syllabus. You can already compare (Days 7 and 9); now you ask what the difference is and what makes something different.",
    outcome="Ask and answer 'What's the difference?' and give your opinion.",
    minutes="20",
    explanation=[js(x) for x in [
        "**What is the difference between** A **and** B? = A ilə B arasındakı fərq nədir? Always **between … and**.",
        "**What makes** A **different**? = A-nı fərqli edən nədir? After makes, use the object form: what makes **him / her / them** different.",
        "Answer with **The main difference is that** + sentence, or **A is different from B**.",
        "Give opinions with **I think / In my opinion** + sentence, and support them with **because**.",
    ]],
    patterns=[pattern("Asking about a difference", [("What is", "question", "What's"), ("the difference", "object", "the difference"), ("between A", "other", "between tea"), ("and B?", "other", "and coffee?")]),
              pattern("What makes … different?", [("What", "question", "What"), ("makes", "verb", "makes"), ("object", "object", "Ahmad"), ("adjective", "complement", "different?")])],
    examples=[it(14, "examples")[i] for i in (5, 6, 7)] + [
        C(en="The main difference is that the train is faster.", note="**The main difference is that** + sentence."),
        C(en="Ahmad is very different from Tofig.", note="different **from**."),
        C(en="What makes this café so special?", note="**What makes** + thing + adjective."),
        C(en="There's no difference between them.", note="**no difference** = the same."),
    ],
    forms=[],
    mistakes=[it(14, "mistakes")[i] for i in (3, 4)] + [
        C(wrong="What is difference between A and B?", right="What is the difference between A and B?", why="**the** difference."),
        C(wrong="He is different than his brother.", right="He is different from his brother.", why="different **from**."),
    ],
    guided=guided("Build: What makes Ahmad different?", [
        ("Question word", "question", ["What", "Who", "How"], 0, "Asking about a reason → **What**."),
        ("Verb", "verb", ["makes", "does make", "make"], 0, "What + **makes** (no do)."),
        ("Person", "object", ["Ahmad", "Ahmad's", "to Ahmad"], 0, "makes + person."),
        ("Adjective", "complement", ["different?", "difference?", "differently?"], 0, "makes someone **different**."),
    ], "What makes Ahmad different?"),
    practice=[d14p[2], d14p[3], d14p[9]] + [
        C(id="x", type="choice", prompt="Choose the correct question.", options=["What is the difference of tea and coffee?", "What is the difference between tea and coffee?", "What is difference between tea and coffee?"], answer=1, explanation="the difference **between** A **and** B.", skill="questions"),
        C(id="x", type="choice", prompt="Choose the correct sentence.", options=["She is different from her sister.", "She is different than her sister.", "She is difference from her sister."], answer=0, explanation="different **from**.", skill="form"),
        C(id="x", type="transform", prompt="Ask about the difference.", source="A lake. A pond.", instruction="Start with: What is the difference", accept=["What is the difference between a lake and a pond?", "What's the difference between a lake and a pond?"], explanation="the difference **between** … **and** …", skill="questions"),
        C(id="x", type="order", prompt="Put the words in order.", tiles=["The", "main", "difference", "is", "that", "it's", "cheaper."], explanation="**The main difference is that** + sentence.", skill="word-order"),
        C(id="x", type="correct", prompt="Fix the mistake.", wrong="What makes he so popular?", accept=["What makes him so popular?"], explanation="After makes → **him**.", skill="form"),
        C(id="x", type="speak", prompt="Answer: What makes your city different?", target="What makes my city different is the old town and the sea.", explanation="**What makes … different is** …", skill="speaking"),
        C(id="x", type="translate", **{"from": "az"}, prompt="Translate into English.", source="Əhmədi fərqli edən nədir?", accept=["What makes Ahmad different?", "What makes Ahmed different?"], explanation="'fərqli edən' → **What makes … different** (original notes).", skill="writing"),
    ],
    vocabulary=[it(14, "vocabulary")[i] for i in (0, 4, 5)] + [
        C(term="the main difference", meaning="the most important difference", example="The main difference is the price."),
        C(term="similar", meaning="almost the same", example="Our jobs are very similar."),
    ],
    dialogue=L[14]["dialogue"],
    review=[d14r[0], d14r[3]] + [
        C(id="x", type="fill", prompt="Complete.", sentence="What's the difference ___ a lake and a sea?", accept=["between"], traps=[{"text": "of", "feedback": "the difference **between** A and B."}], explanation="**between** … and …", skill="form"),
        C(id="x", type="correct", prompt="Fix the mistake.", wrong="My phone is different than yours.", accept=["My phone is different from yours."], explanation="different **from**.", skill="form"),
        C(id="x", type="choice", prompt="Which answer fits: 'What makes this hotel special?'", options=["The view from every room.", "Yes, it is.", "Between the hotels."], answer=0, explanation="Answer with the thing that makes it special.", skill="meaning"),
    ],
)
print("days 9, 16 done")

p26, r26, e26, m26, x26, v26 = it(26, "practice"), it(26, "review"), it(26, "examples"), it(26, "mistakes"), it(26, "explanation"), it(26, "vocabulary")
p27, r27, e27, m27, x27, v27 = it(27, "practice"), it(27, "review"), it(27, "examples"), it(27, "mistakes"), it(27, "explanation"), it(27, "vocabulary")
p28, r28, e28, m28, x28, v28 = it(28, "practice"), it(28, "review"), it(28, "examples"), it(28, "mistakes"), it(28, "explanation"), it(28, "vocabulary")

# Day 22 — each other, one another; either … or, neither … nor
build(
    22, 26,
    title="Each other · either … or · neither … nor",
    objective="Say that people do something to each other, and choose between two options with either … or and neither … nor.",
    builds_on="Topic 22 of the syllabus. Small words that join two people or two options inside any frame you know.",
    outcome="Talk about relationships and choices between two things.",
    minutes="20",
    explanation=[x26[0], x26[1], x26[2]],
    patterns=[pattern("Either … or", [("Subject", "subject", "We"), ("can", "modal", "can"), ("either A", "verb", "either walk"), ("or B", "other", "or take a taxi")]),
              pattern("Neither … nor", [("Neither A", "subject", "Neither Ali"), ("nor B", "subject", "nor Sara"), ("verb (positive)", "verb", "came")])],
    examples=e26[:5] + [C(en="I don't like it either.", note="**either** at the end of a negative = too."), C(en="Either is fine.", note="**Either** alone = one of the two, I don't mind which.")],
    forms=[],
    mistakes=[m26[0], m26[3], m26[4], C(wrong="Neither Ali or Sara came.", right="Neither Ali nor Sara came.", why="**neither … nor**, **either … or**.")],
    guided=guided("Build: Neither Tofig nor Ahmad came.", [
        ("First word", "subject", ["Neither", "Either", "Not"], 0, "Not A and not B → **Neither**."),
        ("Person A", "subject", ["Tofig", "Tofig's", "to Tofig"], 0, "A person."),
        ("Partner word", "connector", ["nor Ahmad", "or Ahmad", "and Ahmad"], 0, "neither … **nor**."),
        ("Verb", "verb", ["came.", "didn't come.", "not came."], 0, "Neither is already negative → positive verb."),
    ], "Neither Tofig nor Ahmad came."),
    practice=[p26[0], p26[1], p26[4], p26[5]] + [
        C(id="x", type="fill", prompt="Complete.", sentence="My parents call each ___ every evening.", accept=["other"], traps=[{"text": "another", "feedback": "each **other** (one another is two words with one)."}], explanation="**each other** = two-way.", skill="vocabulary"),
        C(id="x", type="correct", prompt="Fix the mistake.", wrong="Neither my phone nor my laptop doesn't work.", accept=["Neither my phone nor my laptop works.", "Neither my phone nor my laptop is working."], explanation="**Neither … nor** is already negative.", skill="negatives"),
        C(id="x", type="listen", prompt="Listen and type.", audioText="You can either stay here or come with us.", accept=["You can either stay here or come with us."], explanation="**either … or** = one of two.", skill="listening"),
        C(id="x", type="translate", **{"from": "az"}, prompt="Translate into English.", source="Onlar bir-birini sevir.", accept=["They love each other.", "They love one another."], explanation="'bir-birini' → **each other**.", skill="writing"),
    ],
    vocabulary=v26[:3] + [C(term="each other", meaning="bir-biri (two-way)", example="We trust each other."), C(term="one another", meaning="same as each other, a bit formal", example="The players support one another.")],
    dialogue=dialogue("Old friends", "Two friends meet after a long time.", [
        ("Lala", "Do you and Murad still see each other?"),
        ("Rena", "Not often. We either text or call once a month."),
        ("Lala", "And your sisters? Do they visit you?"),
        ("Rena", "Neither Aysel nor Gunel has time these days."),
        ("Lala", "I don't see my sister much either."),
    ], ["see each other", "either text or call", "Neither Aysel nor Gunel", "either"]),
    review=[r26[1], r26[3], r26[4]] + [
        C(id="x", type="choice", prompt="Choose the correct sentence.", options=["We can either go today or tomorrow.", "We can either go today nor tomorrow.", "We can neither go today or tomorrow."], answer=0, explanation="**either … or**.", skill="form"),
        C(id="x", type="transform", prompt="Combine with neither … nor.", source="Ali can't swim. Sara can't swim.", instruction="Start with: Neither", accept=["Neither Ali nor Sara can swim."], explanation="Neither A nor B + positive verb.", skill="form"),
    ],
)

# Day 23 — despite, in spite of, according to
build(
    23, 27,
    title="Despite, in spite of, according to",
    objective="Show contrast with despite / in spite of + noun or -ing, and quote a source with according to.",
    builds_on="Topic 23 of the syllabus. Tomorrow (Day 24) you'll meet although and even though, which take a whole sentence.",
    outcome="Say what happened in spite of a problem, and report what others say.",
    minutes="20",
    explanation=[x27[1], x27[3], js("**Despite** and **in spite of** mean the same (…-a baxmayaraq). Never **despite of**. After them: a noun (the rain) or verb-**ing** (being tired) — not a full sentence."), js("**According to** + a person or source = …-a görə: **According to** Tofig, the shop is closed. For your own opinion say **in my opinion**, not according to me.")],
    patterns=[pattern("Despite + noun", [("Despite", "connector", "Despite"), ("noun", "object", "the rain,"), ("sentence", "subject", "we went out")]),
              pattern("According to", [("According to", "connector", "According to"), ("source", "object", "the news,"), ("sentence", "subject", "the road is closed")])],
    examples=[e27[2], e27[3], e27[5]] + [C(en="Despite being tired, she finished the report.", note="**Despite** + -ing."), C(en="According to Tofig, the shop is closed.", note="**According to** + person (original notes)."), C(en="In spite of the noise, the baby slept.", note="**In spite of** + noun.")],
    forms=[],
    mistakes=[m27[0], m27[2], m27[4], C(wrong="Despite of the rain, we played.", right="Despite the rain, we played.", why="**Despite** has no of. (In spite **of** has.)")],
    guided=L[27]["guided"],
    practice=[p27[1], p27[3], p27[4], p27[8]] + [
        C(id="x", type="choice", prompt="Which word fits: '___ the bad weather, the match went ahead.'", options=["Despite", "Although", "Because"], answer=0, explanation="Before a noun → **Despite**.", skill="form"),
        C(id="x", type="fill", prompt="Complete with one word.", sentence="In spite ___ the price, they bought the car.", accept=["of"], explanation="**In spite of**.", skill="form"),
        C(id="x", type="order", prompt="Put the words in order.", tiles=["According", "to", "the", "forecast,", "it", "will", "rain."], explanation="**According to** + source.", skill="word-order"),
        C(id="x", type="translate", **{"from": "az"}, prompt="Translate into English.", source="Yağışa baxmayaraq, çölə çıxdıq.", accept=["Despite the rain, we went out.", "In spite of the rain, we went out.", "Despite the rain we went out."], explanation="'…-a baxmayaraq' + isim → **Despite** / **In spite of**.", skill="writing"),
    ],
    vocabulary=[v27[3], v27[5]] + [C(term="according to", meaning="…-a görə", example="According to my teacher, I'm ready."), C(term="despite", meaning="…-a baxmayaraq", example="Despite the cold, we swam."), C(term="anyway", meaning="in any case, despite that", example="It was raining, but we went anyway.")],
    dialogue=dialogue("After the match", "Two fans talk after a football match.", [
        ("Elvin", "Despite the rain, the stadium was full!"),
        ("Toghrul", "I know. And in spite of playing with ten men, we won."),
        ("Elvin", "According to the coach, the team was very tired."),
        ("Toghrul", "Despite that, they ran for ninety minutes."),
        ("Elvin", "What a game!"),
    ], ["Despite the rain", "in spite of playing", "According to the coach", "Despite that"]),
    review=[r27[0]] + [
        C(id="x", type="fill", prompt="Complete.", sentence="___ to the news, the bridge is closed.", accept=["According"], explanation="Source → **According to**.", skill="vocabulary"),
        C(id="x", type="correct", prompt="Fix the mistake.", wrong="In spite the traffic, we arrived on time.", accept=["In spite of the traffic, we arrived on time.", "Despite the traffic, we arrived on time."], explanation="**In spite of** (three words).", skill="form"),
        C(id="x", type="transform", prompt="Use despite + -ing.", source="She was ill, but she came to work.", instruction="Start with: Despite", accept=["Despite being ill, she came to work."], explanation="**Despite** + being.", skill="form"),
        C(id="x", type="choice", prompt="How do you give your own opinion?", options=["According to me, it's wrong.", "In my opinion, it's wrong."], answer=1, explanation="According to = what others say.", skill="meaning"),
    ],
)

# Day 24 — whether, if; although, even though
build(
    24, 27,
    title="Whether, if · although, even though",
    objective="Talk about two possibilities with whether / if, and contrast two sentences with although and even though.",
    builds_on="Topic 24 of the syllabus. Yesterday despite took a noun; today although and even though take a whole sentence.",
    outcome="Say what you don't know yet, and what happened even though something else was true.",
    minutes="20",
    explanation=[x27[2], js("**if** can replace whether in questions about yes / no: I don't know **if** he'll come. Use **whether** before **or not** and after a preposition: It depends **on whether** it rains."), x27[0], js("Use **although** or **but** — not both: **Although** it was late, we continued (no but).")],
    patterns=[pattern("Although + sentence", [("Although", "connector", "Although"), ("sentence 1", "subject", "it was cold,"), ("sentence 2", "subject", "we swam")]),
              pattern("Whether … or not", [("I don't know", "subject", "I don't know"), ("whether", "connector", "whether"), ("sentence", "verb", "he will come"), ("or not", "other", "or not")])],
    examples=[e27[0], e27[1], e27[4]] + [C(en="I don't know whether he will come.", note="**whether** = …-ıb-ımadığını."), C(en="I'll go whether you like it or not.", note="**whether … or not** = in either case."), C(en="Can you check if the shop is open?", note="**if** = whether in a yes/no question.")],
    forms=[],
    mistakes=[m27[1], m27[3], C(wrong="Even I was tired, I finished.", right="Even though I was tired, I finished.", why="**Even though** (two words)."), C(wrong="I'm not sure whether or not he will come or not.", right="I'm not sure whether he will come or not.", why="Use **or not** once.")],
    guided=guided("Build: Although it was cold, we swam.", [
        ("Contrast word", "connector", ["Although", "Despite", "But"], 0, "A whole sentence follows → **Although**."),
        ("Sentence 1", "subject", ["it was cold,", "the cold,", "being cold,"], 0, "Although + subject + verb."),
        ("Sentence 2", "subject", ["we swam.", "but we swam.", "swam."], 0, "No **but** after although."),
    ], "Although it was cold, we swam."),
    practice=[p27[0], p27[2], p27[6], p27[7]] + [
        C(id="x", type="choice", prompt="Choose the correct sentence.", options=["It depends on whether it rains.", "It depends on if it rains.", "It depends whether on it rains."], answer=0, explanation="After a preposition → **whether**.", skill="form"),
        C(id="x", type="fill", prompt="Complete with one word.", sentence="Even ___ she was nervous, she gave a great speech.", accept=["though"], explanation="**Even though**.", skill="form"),
        C(id="x", type="transform", prompt="Rewrite with although.", source="It was late, but the shop was open.", instruction="Start with: Although", accept=["Although it was late, the shop was open.", "Although it was late the shop was open."], explanation="Although + sentence, no but.", skill="form"),
        C(id="x", type="translate", **{"from": "az"}, prompt="Translate into English.", source="Onun gəlib-gəlməyəcəyini bilmirəm.", accept=["I don't know whether he will come.", "I don't know if he will come.", "I don't know whether she will come.", "I don't know if she will come.", "I don't know whether he will come or not."], explanation="'…-ıb-ımayacağını' → **whether / if**.", skill="writing"),
    ],
    vocabulary=[v27[4]] + [C(term="although", meaning="baxmayaraq ki", example="Although I was busy, I helped him."), C(term="even though", meaning="hətta … olsa da", example="Even though it was raining, we played."), C(term="whether", meaning="…-ıb-ımadığını", example="Ask her whether she's free."), C(term="I wonder whether…", meaning="maraqlıdır, görəsən…", example="I wonder whether he's home.")],
    dialogue=dialogue("A job offer", "Leyla talks to her father about a new job.", [
        ("Leyla", "I got an offer, but I don't know whether I should take it."),
        ("Father", "Is it a good company?"),
        ("Leyla", "Yes. Although the salary is lower, the work is more interesting."),
        ("Father", "Even though it pays less, you'll learn more."),
        ("Leyla", "True. It depends on whether they let me work from home."),
    ], ["whether I should take it", "Although the salary is lower", "Even though it pays less", "depends on whether"]),
    review=[r27[1], r27[2], r27[4]] + [
        C(id="x", type="choice", prompt="Which sentence is correct?", options=["Although it was late, but we stayed.", "Although it was late, we stayed."], answer=1, explanation="No **but** after although.", skill="form"),
        C(id="x", type="order", prompt="Put the words in order.", tiles=["I'm", "not", "sure", "whether", "it's", "true."], explanation="**whether** + sentence.", skill="word-order"),
    ],
)

# Day 25 — prefer, would rather
build(
    25, 26,
    title="Prefer, would rather",
    objective="Say what you like more with prefer, and what you'd choose with would rather.",
    builds_on="Topic 25 of the syllabus. Would comes from Day 18 (if I came, I would go); here it makes polite choices.",
    outcome="Choose between options politely and say what you like more.",
    minutes="20",
    explanation=[x26[3], x26[4], js("Quick check: **prefer** A **to** B, but would rather A **than** B.")],
    patterns=[pattern("Prefer A to B", [("Subject", "subject", "I"), ("prefer", "verb", "prefer"), ("A", "object", "tea"), ("to B", "other", "to coffee")]),
              pattern("Would rather … than", [("I'd rather", "modal", "I'd rather"), ("base verb", "verb", "walk"), ("than + base verb", "other", "than drive")])],
    examples=[e26[5], e26[6], e26[7]] + [C(en="I prefer walking to driving.", note="prefer + -ing + **to** + -ing."), C(en="Would you rather stay in or go out?", note="Question: **Would you rather** A **or** B?"), C(en="I prefer to work in the morning.", note="**prefer to** + verb.")],
    forms=[],
    mistakes=[m26[1], m26[2], C(wrong="I would rather to have tea.", right="I would rather have tea.", why="would rather + base verb, no to."), C(wrong="I prefer more coffee than tea.", right="I prefer coffee to tea.", why="prefer already means 'like more'.")],
    practice=[p26[2], p26[3], p26[6], p26[7], p26[8], p26[9], p26[10]] + [
        C(id="x", type="translate", **{"from": "az"}, prompt="Translate into English.", source="Evdə qalmağı üstün tuturam.", accept=["I'd rather stay home.", "I would rather stay home.", "I prefer to stay home.", "I prefer staying home.", "I'd rather stay at home.", "I prefer to stay at home."], explanation="'üstün tuturam' → **I'd rather** / **I prefer**.", skill="writing"),
    ],
    vocabulary=v26[3:6] + [C(term="prefer", meaning="üstün tutmaq", example="Which do you prefer?"), C(term="would rather", meaning="… daha yaxşı olardı / üstün tutardım", example="I'd rather not say.")],
    review=[r26[0], r26[2]] + [
        C(id="x", type="fill", prompt="Complete with to or than.", sentence="She prefers swimming ___ running.", accept=["to"], traps=[{"text": "than", "feedback": "prefer A **to** B."}], explanation="prefer … **to** …", skill="form"),
        C(id="x", type="order", prompt="Put the words in order.", tiles=["I'd", "rather", "walk", "than", "drive."], explanation="would rather + verb + than + verb.", skill="word-order"),
        C(id="x", type="choice", prompt="Choose the correct sentence.", options=["Would you rather to come?", "Would you rather come?", "Would you rather coming?"], answer=1, explanation="would rather + base verb.", skill="form"),
    ],
)

# Day 26 — not only … but also; the thing is; the main question is
build(
    26, 27,
    title="Not only … but also · the thing is · the main question is",
    objective="Add a stronger second point, and lead into the real problem or question in a discussion.",
    builds_on="Topic 26 of the syllabus. Phrases that make your speaking sound natural and organised — very useful for IELTS Speaking (Day 33).",
    outcome="Give opinions and disagree politely in a discussion.",
    minutes="20",
    explanation=[x27[4], js("**not only … but also** joins two good (or bad) points: The plan is **not only** cheaper **but also** faster."), js("**The thing is, …** introduces the real problem (informal): **The thing is**, I don't have time."), js("**The main question is** + question word + sentence: **The main question is how** we pay for it. Also: **The problem is that…**, **The point is that…**")],
    patterns=[pattern("Not only … but also", [("Subject + be", "subject", "She is"), ("not only A", "complement", "not only smart"), ("but also B", "complement", "but also kind")]),
              pattern("The main question is", [("The main question is", "subject", "The main question is"), ("question word", "question", "who"), ("sentence", "verb", "will pay")])],
    examples=[e27[6], e27[7]] + [C(en="He is not only smart but also kind.", note="**not only** A **but also** B."), C(en="The thing is, I don't have enough time.", note="**The thing is** = the real problem."), C(en="The main question is who will pay for it.", note="**The main question is** + who/how/whether…"), C(en="The point is that we need a decision today.", note="**The point is that** + sentence.")],
    forms=[],
    mistakes=[C(wrong="She is not only smart but kind.", right="She is not only smart but also kind.", why="not only … but **also**."), C(wrong="The main question is who will pay for it?", right="The main question is who will pay for it.", why="Statement word order, no question mark."), C(wrong="The thing is that, I'm busy.", right="The thing is, I'm busy.", why="Spoken: **The thing is,** + sentence."), C(wrong="Not only he is rich, but also famous.", right="He is not only rich but also famous.", why="Put not only before the first point.")],
    guided=guided("Build: The plan is not only cheaper but also faster.", [
        ("Subject + be", "subject", ["The plan is", "The plan", "Is the plan"], 0, "Statement: **The plan is**."),
        ("First point", "complement", ["not only cheaper", "not cheaper only", "only not cheaper"], 0, "**not only** + point."),
        ("Second point", "complement", ["but also faster.", "but faster also.", "also but faster."], 0, "**but also** + point."),
    ], "The plan is not only cheaper but also faster."),
    practice=[p27[5], p27[9], p27[10]] + [
        C(id="x", type="choice", prompt="Choose the correct sentence.", options=["He's not only funny but also clever.", "He's not only funny but clever also.", "He's only not funny but also clever."], answer=0, explanation="**not only** … **but also** …", skill="form"),
        C(id="x", type="fill", prompt="Complete.", sentence="The ___ is, I can't afford it.", accept=["thing"], explanation="**The thing is**, …", skill="vocabulary"),
        C(id="x", type="transform", prompt="Make it a main question.", source="Who will do the work?", instruction="Start with: The main question is", accept=["The main question is who will do the work.", "The main question is who will do the work"], explanation="Statement order after **The main question is**.", skill="questions"),
        C(id="x", type="order", prompt="Put the words in order.", tiles=["The", "problem", "is", "that", "we", "are", "late."], explanation="**The problem is that** + sentence.", skill="word-order"),
        C(id="x", type="correct", prompt="Fix the mistake.", wrong="This phone is not only cheap but good.", accept=["This phone is not only cheap but also good."], explanation="but **also**.", skill="form"),
        C(id="x", type="translate", **{"from": "az"}, prompt="Translate into English.", source="Məsələ ondadır ki, vaxtım yoxdur.", accept=["The thing is, I don't have time.", "The thing is I don't have time.", "The problem is that I don't have time.", "The thing is, I have no time."], explanation="'Məsələ ondadır ki' → **The thing is**.", skill="writing"),
    ],
    vocabulary=[v27[0], v27[1], v27[2]] + [C(term="The point is…", meaning="əsas fikir budur ki", example="The point is, we need help."), C(term="To be honest,…", meaning="düzünü desəm", example="To be honest, I didn't like it.")],
    review=[
        C(id="x", type="choice", prompt="Which phrase introduces the real problem?", options=["The thing is,", "For example,", "As usual,"], answer=0, explanation="**The thing is** = the real problem.", skill="meaning"),
        C(id="x", type="fill", prompt="Complete.", sentence="She speaks not only English ___ also French.", accept=["but"], explanation="not only … **but** also.", skill="form"),
        C(id="x", type="order", prompt="Put the words in order.", tiles=["The", "main", "question", "is", "how", "we", "pay."], explanation="Statement order after the main question is.", skill="word-order"),
        C(id="x", type="correct", prompt="Fix the mistake.", wrong="The main question is where are we going?", accept=["The main question is where we are going.", "The main question is where we're going."], explanation="Statement word order.", skill="questions"),
        C(id="x", type="speak", prompt="Disagree politely.", target="I see your point, but the thing is, it's too expensive.", explanation="**I see your point, but the thing is…**", skill="speaking"),
    ],
)

# Day 27 — prepositions
build(
    27, 28,
    title="Prepositions: at, on, in and more",
    objective="Choose the right preposition for time and place, and use to, from, with, about, for.",
    builds_on="Topic 27 of the syllabus. Small words that sit inside every sentence you build.",
    outcome="Say when and where things happen precisely.",
    minutes="20",
    explanation=[x28[0], x28[1], js("Other key prepositions: **to** (direction, -a), **from** (-dan), **with** (ilə), **about** (haqqında), **for** (üçün)."), js("**arrive in** a city / country, **arrive at** a building — never arrive to. But **go to**, **come to**.")],
    patterns=it(28, "patterns")[:1] + [pattern("Place", [("Subject + be", "subject", "The keys are"), ("preposition", "other", "on"), ("place", "place", "the table")])],
    examples=e28[:3] + [C(en="I'm at home now.", note="**at** home, **at** work, **at** school."), C(en="The picture is on the wall.", note="A surface → **on**."), C(en="I talked to her about the trip.", note="talk **to** someone **about** something."), C(en="This gift is from my sister.", note="**from** = -dan.")],
    forms=[],
    mistakes=[m28[0], m28[4], C(wrong="I am in home.", right="I am at home.", why="Fixed: **at** home."), C(wrong="We met in the morning on 9 o'clock.", right="We met in the morning at 9 o'clock.", why="Clock time → **at**.")],
    guided=guided("Build: See you on Monday at nine.", [
        ("Greeting", "verb", ["See you", "Seeing you", "See"], 0, "Fixed phrase: **See you**."),
        ("Day", "time", ["on Monday", "in Monday", "at Monday"], 0, "Days → **on**."),
        ("Time", "time", ["at nine.", "in nine.", "on nine."], 0, "Clock time → **at**."),
    ], "See you on Monday at nine."),
    practice=[p28[i] for i in (0, 2, 6, 7, 9, 10)] + [
        C(id="x", type="choice", prompt="Choose the correct sentence.", options=["The keys are on the table.", "The keys are at the table.", "The keys are in the table."], answer=0, explanation="A surface → **on**.", skill="vocabulary"),
        C(id="x", type="translate", **{"from": "az"}, prompt="Translate into English.", source="Mən 2020-ci ildə Bakıda yaşayırdım.", accept=["I lived in Baku in 2020.", "In 2020 I lived in Baku.", "I was living in Baku in 2020.", "In 2020, I lived in Baku."], explanation="City and year → **in**.", skill="writing"),
    ],
    vocabulary=[v28[0], v28[1]] + [C(term="at home / at work", meaning="evdə / işdə", example="I'm at work until six."), C(term="on time", meaning="vaxtında", example="The train was on time."), C(term="in the morning", meaning="səhər", example="I study in the morning.")],
    dialogue=dialogue("Meeting up", "Two friends arrange to meet.", [
        ("Nijat", "Are you free on Saturday?"),
        ("Aysu", "Yes, but only in the afternoon. I'm at work in the morning."),
        ("Nijat", "Let's meet at four, then. At the café on Nizami Street?"),
        ("Aysu", "Great. I'll come from the office by metro."),
        ("Nijat", "Perfect. See you on Saturday at four!"),
    ], ["on Saturday", "in the afternoon", "at work", "at four", "on Nizami Street", "from the office"]),
    review=[r28[0], r28[1]] + [
        C(id="x", type="fill", prompt="Complete with at, on or in.", sentence="My birthday is ___ July.", accept=["in"], explanation="Months → **in**.", skill="vocabulary"),
        C(id="x", type="correct", prompt="Fix the mistake.", wrong="We arrived to London at night.", accept=["We arrived in London at night."], explanation="arrive **in** a city.", skill="vocabulary"),
        C(id="x", type="order", prompt="Put the words in order.", tiles=["The", "phone", "is", "on", "the", "table."], explanation="Surface → **on**.", skill="word-order"),
    ],
)

# Day 30 — as / like, so / such, -ing or to
build(
    30, 28,
    title="As, like · so, such · -ing or to",
    objective="Tell as from like and so from such, and know which verbs take -ing or to.",
    builds_on="Topic 30 of the syllabus. Small choices that make your English sound right.",
    outcome="Describe things strongly and use verb + verb correctly.",
    minutes="20",
    explanation=[x28[2], x28[3], x28[4]],
    patterns=[pattern("Such vs so", [("It's", "subject", "It's"), ("such a", "other", "such a"), ("adjective + noun", "complement", "long flight")])],
    examples=e28[3:8] + [C(en="He works as a teacher.", note="Real job → **as**."), C(en="He talks like a teacher.", note="Similar to → **like**.")],
    forms=[],
    mistakes=[m28[1], m28[2], m28[3], C(wrong="I decided going home.", right="I decided to go home.", why="decide + **to**.")],
    guided=L[28]["guided"],
    practice=[p28[i] for i in (1, 3, 4, 5, 8, 11)] + [
        C(id="x", type="fill", prompt="Complete with so or such.", sentence="It was ___ a good film!", accept=["such"], traps=[{"text": "so", "feedback": "A noun follows (a good film) → such."}], explanation="**such a** + adjective + noun.", skill="form"),
        C(id="x", type="choice", prompt="Choose the correct sentence.", options=["I enjoy to cook.", "I enjoy cooking.", "I enjoy cook."], answer=1, explanation="enjoy + **-ing**.", skill="form"),
    ],
    vocabulary=[v28[2], v28[3], v28[4], v28[5]] + [C(term="such a shame", meaning="çox heyif", example="It's such a shame you can't come.")],
    review=[r28[2], r28[3], r28[4]] + [
        C(id="x", type="choice", prompt="Choose the correct sentence.", options=["She works like a nurse.", "She works as a nurse."], answer=1, explanation="Her real job → **as**.", skill="vocabulary"),
        C(id="x", type="fill", prompt="Complete (want + verb).", sentence="I want ___ learn English.", accept=["to"], explanation="want + **to**.", skill="form"),
    ],
)
print("days 22-27, 30 done")
