import { liveHost } from "@/content/site";
import { readTap, saveTap } from "@/lib/taps";

const answer = (status: number) => new Response(null, { status });

/** Hears from the website that someone tapped Call or Text. See `reach` in src/lib/track.ts. */
export async function POST(request: Request) {
  // Only taps on the live website count, not those on a copy of it or on somebody else's.
  const from = request.headers.get("origin");
  if (from && !(URL.canParse(from) && new URL(from).hostname === liveHost)) return answer(403);

  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return answer(400);
  }

  const tap = readTap(input, request.headers);
  if (!tap) return answer(400);

  await saveTap(tap);
  return answer(204);
}
