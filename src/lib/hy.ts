import {
  aside,
  plain,
  starters,
  things,
  topics,
  unknown,
  unsure,
  verdict,
  type Link,
  type Thing,
  type Topic,
} from "@/content/hy";

/**
 * How Hy finds an answer, all in the visitor's browser: no AI service, no
 * network, no cost. The question is cut into words, and each topic in
 * `@/content/hy` scores points for the words and phrases it shares with it.
 * Phrases score more than single words, and rare words more than common ones.
 */

export type Reply = { text: string; list?: string[]; links?: Link[]; next: string[] };

type Span = { start: number; end: number };

const size = ({ start, end }: Span) => end - start;

/** Chat shorthand, and short plurals the rule below would miss. */
const irregular: Record<string, string> = {
  u: "you",
  ya: "you",
  yall: "you",
  ur: "your",
  r: "are",
  wat: "what",
  abt: "about",
  plz: "please",
  tvs: "tv",
  pcs: "pc",
  cds: "cd",
};

/** Laptops → laptop, batteries → battery, switches → switch. Rough, but the same both ways. */
function stem(word: string) {
  if (irregular[word]) return irregular[word];
  if (word.length > 4 && word.endsWith("ies")) return `${word.slice(0, -3)}y`;
  if (word.length > 4 && /(ches|shes|xes|sses)$/.test(word)) return word.slice(0, -2);
  if (word.length > 3 && word.endsWith("s") && !/(ss|us|is)$/.test(word)) return word.slice(0, -1);
  return word;
}

/** "Drop-off? Don’t know!" becomes ["drop", "off", "dont", "know"]. */
const words = (text: string) =>
  text
    .toLowerCase()
    .replace(/[’'`]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean)
    .map(stem);

/** Where a phrase starts in what was said, or -1. */
function find(said: string[], phrase: string[]) {
  for (let start = 0; start + phrase.length <= said.length; start++) {
    if (phrase.every((word, i) => said[start + i] === word)) return start;
  }
  return -1;
}

/** One letter added, dropped, changed, or two swapped: "labtop" and "laptop". */
function near(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.length === b.length) {
    return (
      a.slice(i + 1) === b.slice(i + 1) ||
      (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2))
    );
  }
  const [short, long] = a.length < b.length ? [a, b] : [b, a];
  return short.slice(i) === long.slice(i + 1);
}

/** Words that say little about what someone wants. */
const filler = new Set(
  words(
    "a an the i im ive id me my mine we our you your u is are am was be do does did can could would will should to of for in on at with and or but it its this that these those there here what which who how please pls hi hey hello any some all old used broken new just also so about too very much many have has got get want need like lot lots bunch few couple",
  ),
);
/** Words that ask whether we take something. */
const taking = new Set(
  words("take buy accept recycle want collect bring sell drop handle purchase dispose pick rid throw dump toss junk"),
);
/** Words that ask about something else: where, when or how. */
const asking = new Set(words("where when how why"));
/** Words so common here that they say almost nothing. */
const faint = new Set(
  words("where when recycle recycling recycled electronic electronics device equipment tech stuff item thing"),
);

type Known = { topic: Topic; single: string[]; phrases: string[][] };

const known: Known[] = topics
  .filter(({ answer }) => answer)
  .map((topic) => {
    const keys = topic.keys.map(words).filter((key) => key.length);
    return {
      topic,
      single: [...new Set(keys.filter((key) => key.length === 1).map(([word]) => word))],
      phrases: keys.filter((key) => key.length > 1),
    };
  });

/** How many topics use each word on its own. */
const spread = new Map<string, number>();
for (const { single } of known) {
  for (const word of single) spread.set(word, (spread.get(word) ?? 0) + 1);
}
const weight = (word: string) => (faint.has(word) ? 1 : 3 / Math.sqrt(spread.get(word) ?? 1));

type Named = { thing: Thing; buy: boolean; keys: string[][] };

const named: Named[] = [
  ...things.yes.map((thing) => ({ thing, buy: true, keys: thing.keys.map(words) })),
  ...things.no.map((thing) => ({ thing, buy: false, keys: thing.keys.map(words) })),
];

const vocabulary = new Set([
  ...known.flatMap(({ single, phrases }) => [...single, ...phrases.flat()]),
  ...named.flatMap(({ keys }) => keys.flat()),
]);
const longer = [...vocabulary].filter((word) => word.length >= 5);

/** Fixes a slip of the finger in a longer word that Hy would otherwise not know. */
const mend = (word: string) =>
  word.length < 6 || filler.has(word) || vocabulary.has(word) || /\d/.test(word)
    ? word
    : (longer.find((other) => near(word, other)) ?? word);

/** The topic that fits best, and the phrases that matched anywhere. */
function rank(heard: string[]) {
  const set = new Set(heard);
  const covered: Span[] = [];
  let best: Topic | undefined;
  let score = 0;
  for (const { topic, single, phrases } of known) {
    let points = 0;
    for (const word of single) if (set.has(word)) points += weight(word);
    for (const phrase of phrases) {
      const start = find(heard, phrase);
      if (start < 0) continue;
      points += 4 * phrase.length;
      covered.push({ start, end: start + phrase.length });
    }
    if (points > score) {
      best = topic;
      score = points;
    }
  }
  return { best, score, covered };
}

/** What was named that we do or don't buy. "Memory card" is a topic of its own, not memory. */
function spot(heard: string[], covered: Span[]) {
  const hits: (Span & { entry: Named })[] = [];
  for (const entry of named) {
    for (const key of entry.keys) {
      for (let start = 0; start + key.length <= heard.length; start++) {
        if (key.every((word, i) => heard[start + i] === word)) {
          hits.push({ entry, start, end: start + key.length });
        }
      }
    }
  }
  hits.sort((a, b) => size(b) - size(a));
  const kept: typeof hits = [];
  for (const hit of hits) {
    const within = (span: Span) =>
      span.start <= hit.start && hit.end <= span.end && size(span) > size(hit);
    const crosses = (span: Span) => span.start < hit.end && hit.start < span.end;
    if (!covered.some(within) && !kept.some(crosses)) kept.push(hit);
  }
  return kept.sort((a, b) => a.start - b.start);
}

/** Too vague to say we're not sure about. */
const vague = new Set(["look", "it", "them", "that", "this", "one", "ones", "stuff", "things", "care", "me", "us"]);

/** "Do you take monitors?" gives "monitors". */
function wanted(question: string) {
  const text = question
    .toLowerCase()
    .replace(/[’'`]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
  const match =
    /\b(?:do|does|will|would|can|could)\s+(?:you|u|yall|ya)\s+(?:guys\s+)?(?:also\s+)?(?:take|accept|buy|recycle|want|collect|pick up|handle|purchase|get rid of)\s+(.+)$/.exec(
      text,
    ) ??
    /\bcan\s+i\s+(?:bring|recycle|sell|drop off|drop|get rid of|dispose of|send)\s+(.+)$/.exec(text) ??
    /^(?:what|how)\s+about\s+(.+)$/.exec(text);
  if (!match) return "";
  let what = ` ${match[1]} `
    .replace(/\s(?:too|also|as well|please|pls|here|there|for free|for cash|today|now)(?=\s)/g, " ")
    .trim();
  while (/^(?:my|our|your|an?|the|some|any|old|used|broken|these|those|all|of)\s/.test(what)) {
    what = what.replace(/^\S+\s+/, "");
  }
  what = what.replace(/\s+/g, " ").trim();
  return what && !vague.has(what) && what.split(" ").length <= 4 ? what : "";
}

const said = (topic: Topic, heard: string[]): Reply => ({
  text: topic.answer,
  list: topic.list,
  links: topic.links,
  next: (topic.next ?? starters).filter((ask) => words(ask).join(" ") !== heard.join(" ")).slice(0, 3),
});

/** Hy's answer to a question. */
export function reply(question: string): Reply {
  const heard = words(question).map(mend);
  const { best, score, covered } = rank(heard);
  const hits = spot(heard, covered);
  const found = [...new Set(hits.map(({ entry }) => entry))];
  const yes = found.filter(({ buy }) => buy).map(({ thing }) => thing);
  const no = found.filter(({ buy }) => !buy).map(({ thing }) => thing);

  // "Do you take laptops?", or just "laptops", is about the thing itself.
  // "How much for my laptop?" is about the money, unless nothing else fits.
  // "Can I drop off my TV?" is always about the TV.
  if (found.length) {
    const asks = heard.some((word) => asking.has(word));
    const takes = heard.some((word) => taking.has(word));
    const rest = heard.filter(
      (word, i) =>
        !filler.has(word) && !taking.has(word) && !hits.some(({ start, end }) => start <= i && i < end),
    );
    const keen =
      find(heard, ["what", "about"]) >= 0 ||
      find(heard, ["how", "about"]) >= 0 ||
      (takes && (!asks || no.length > 0)) ||
      (!asks && !rest.length);
    if ((takes && no.length) || score < (keen ? 12 : 3)) return said(verdict(yes, no), heard);
  }

  const other = found.length ? "" : wanted(question);
  if (other && rank(words(other).map(mend)).score === 0) return said(unknown(other), heard);

  if (!best || score < 1) return said(unsure, heard);

  const answer = said(best, heard);
  const unsaid = no.filter(({ name }) => !answer.text.toLowerCase().includes(plain(name).toLowerCase()));
  if (unsaid.length) answer.text = `${answer.text} ${aside(unsaid)}`;
  // An offer about one kind of thing starts with that thing ticked.
  const items = yes.flatMap(({ id }) => (id ? [`&item=${id}`] : [])).join("");
  if (items) {
    answer.links = answer.links?.map((link) =>
      link.href === "/contact?i=offer" ? { ...link, href: link.href + items } : link,
    );
  }
  return answer;
}
