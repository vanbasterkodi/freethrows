import { getStore } from "@netlify/blobs";

const DEFAULT_STATE = {
  teamName: "Team Free Throws",
  sortKey: "pct",
  minAtt: 0,
  players: []
};

const SORT_KEYS = ["pct", "made", "att", "name"];

function clean(body) {
  const intAt = (v) => Math.max(0, Math.floor(Number(v)) || 0);
  return {
    teamName: String(body?.teamName ?? "").slice(0, 60),
    sortKey: SORT_KEYS.includes(body?.sortKey) ? body.sortKey : "pct",
    minAtt: intAt(body?.minAtt),
    players: Array.isArray(body?.players)
      ? body.players.slice(0, 20).map((p) => {
          const att = intAt(p?.att);
          let made = intAt(p?.made);
          if (made > att) made = att; // can't make more than you attempt
          return {
            id: String(p?.id ?? "").slice(0, 24),
            name: String(p?.name ?? "").slice(0, 40),
            att,
            made
          };
        })
      : []
  };
}

export default async (req) => {
  // "strong" consistency so a save is immediately visible to the next reader
  const store = getStore({ name: "ft-dashboard", consistency: "strong" });

  if (req.method === "GET") {
    const data = (await store.get("state", { type: "json" })) || DEFAULT_STATE;
    return Response.json(data, { headers: { "Cache-Control": "no-store" } });
  }

  if (req.method === "POST") {
    let body;
    try {
      body = await req.json();
    } catch {
      return new Response("Invalid JSON", { status: 400 });
    }
    const saved = clean(body);
    await store.setJSON("state", saved);
    return Response.json({ ok: true });
  }

  return new Response("Method not allowed", { status: 405 });
};

export const config = { path: "/api/data" };
