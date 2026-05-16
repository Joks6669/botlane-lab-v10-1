import { RiotAccount } from "@/lib/types";

const BASE = "https://europe.api.riotgames.com";
const SEASON_2026_START = Math.floor(new Date("2026-01-08T00:00:00Z").getTime() / 1000);

const QUEUES: Record<string, number | null> = {
  all: null,
  ranked_solo: 420,
  ranked_flex: 440,
  normal_draft: 400,
  normal_blind: 430,
};

export function riotKey() {
  const key = process.env.RIOT_API_KEY;
  if (!key) throw new Error("RIOT_API_KEY manquante dans Vercel.");
  return key;
}

export async function getAccount(gameName: string, tagLine: string): Promise<RiotAccount> {
  const res = await fetch(
    `${BASE}/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(gameName)}/${encodeURIComponent(tagLine)}`,
    { headers: { "X-Riot-Token": riotKey() }, cache: "no-store" }
  );

  if (!res.ok) {
    throw new Error(`Impossible de récupérer ${gameName}#${tagLine}. Code ${res.status}`);
  }

  return res.json();
}

export async function getMatchIds(puuid: string, range: string, count: number, queueFilter: string) {
  const queue = QUEUES[queueFilter] ?? null;
  const queueParam = queue ? `&queue=${queue}` : "";

  if (range !== "season2026") {
    const safeCount = Math.min(Math.max(Number(count || 20), 5), 100);
    const res = await fetch(
      `${BASE}/lol/match/v5/matches/by-puuid/${encodeURIComponent(puuid)}/ids?start=0&count=${safeCount}${queueParam}`,
      { headers: { "X-Riot-Token": riotKey() }, cache: "no-store" }
    );

    if (!res.ok) throw new Error(`Impossible de récupérer la liste des matchs. Code ${res.status}`);
    return res.json();
  }

  const ids: string[] = [];

  for (let start = 0; start < 500; start += 100) {
    const res = await fetch(
      `${BASE}/lol/match/v5/matches/by-puuid/${encodeURIComponent(puuid)}/ids?start=${start}&count=100&startTime=${SEASON_2026_START}${queueParam}`,
      { headers: { "X-Riot-Token": riotKey() }, cache: "no-store" }
    );

    if (!res.ok) throw new Error(`Impossible de récupérer les matchs de saison. Code ${res.status}`);

    const page: string[] = await res.json();
    ids.push(...page);

    if (page.length < 100) break;
    await wait(1200);
  }

  return ids;
}

export async function getMatch(matchId: string) {
  const res = await fetch(
    `${BASE}/lol/match/v5/matches/${encodeURIComponent(matchId)}`,
    { headers: { "X-Riot-Token": riotKey() }, cache: "no-store" }
  );

  if (!res.ok) throw new Error(`Impossible de récupérer le match ${matchId}. Code ${res.status}`);
  return res.json();
}

export function queueName(queueId: number) {
  if (queueId === 420) return "Solo/Duo";
  if (queueId === 440) return "Flex";
  if (queueId === 400) return "Normal Draft";
  if (queueId === 430) return "Normal Blind";
  if (queueId === 490) return "Quickplay";
  return `File ${queueId}`;
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
