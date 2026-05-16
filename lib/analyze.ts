import { ComboStat, DuoMatch } from "@/lib/types";
import { comboId, comboStyle, theoreticalScore } from "@/lib/pool";

export function buildAnalysis(matches: DuoMatch[], scanned: number, poolAdc: string[], poolSupport: string[], priorities: string[]) {
  const map = new Map<string, any>();
  const timeline = new Map<string, { date: string; games: number; wins: number }>();
  const queues = new Map<string, { queue: string; games: number; wins: number }>();

  for (const adc of poolAdc) {
    for (const support of poolSupport) {
      const id = comboId(adc, support);
      map.set(id, baseCombo(adc, support, true, priorities.includes(id)));
    }
  }

  for (const match of matches) {
    const id = match.comboId;
    if (!map.has(id)) {
      map.set(id, baseCombo(match.carry, match.support, false, false));
    }

    const stat = map.get(id);
    stat.games += 1;
    stat.wins += match.win ? 1 : 0;
    stat.kdaTotal += (match.kills + match.assists) / Math.max(1, match.deaths);
    stat.damageTotal += match.damage;
    stat.visionTotal += match.vision;
    stat.goldTotal += match.gold;
    stat.csTotal += match.cs;

    const date = match.date.slice(0, 10);
    const day = timeline.get(date) ?? { date, games: 0, wins: 0 };
    day.games += 1;
    day.wins += match.win ? 1 : 0;
    timeline.set(date, day);

    const queue = queues.get(match.queue) ?? { queue: match.queue, games: 0, wins: 0 };
    queue.games += 1;
    queue.wins += match.win ? 1 : 0;
    queues.set(match.queue, queue);
  }

  const combos = Array.from(map.values()).map(finalize).sort(scoreSort);
  const poolCombos = combos.filter((c) => c.inPool).sort(scoreSort);
  const offPoolCombos = combos.filter((c) => !c.inPool && c.games > 0).sort(scoreSort);

  const duoGames = matches.length;
  const wins = matches.filter((m) => m.win).length;

  return {
    summary: {
      scanned,
      duoGames,
      wins,
      winrate: duoGames ? Math.round((wins / duoGames) * 100) : null,
      date: new Date().toISOString(),
    },
    combos,
    poolCombos,
    offPoolCombos,
    history: matches.slice(0, 80),
    charts: {
      timeline: Array.from(timeline.values()).sort((a, b) => a.date.localeCompare(b.date)).map((d) => ({
        ...d,
        winrate: Math.round((d.wins / d.games) * 100),
      })),
      queues: Array.from(queues.values()).map((q) => ({
        ...q,
        winrate: Math.round((q.wins / q.games) * 100),
      })),
      topCombos: combos.filter((c) => c.games > 0).slice(0, 10),
    },
  };
}

function baseCombo(carry: string, support: string, inPool: boolean, priority: boolean) {
  return {
    id: comboId(carry, support),
    carry,
    support,
    inPool,
    priority,
    games: 0,
    wins: 0,
    winrate: null,
    kda: null,
    damage: null,
    vision: null,
    gold: null,
    cs: null,
    score: theoreticalScore(carry, support, priority),
    confidence: "Théorique",
    style: inPool ? comboStyle(carry, support) : "Hors pool",
    kdaTotal: 0,
    damageTotal: 0,
    visionTotal: 0,
    goldTotal: 0,
    csTotal: 0,
  };
}

function finalize(stat: any): ComboStat {
  if (stat.games > 0) {
    stat.winrate = Math.round((stat.wins / stat.games) * 100);
    stat.kda = round(stat.kdaTotal / stat.games, 2);
    stat.damage = Math.round(stat.damageTotal / stat.games);
    stat.vision = Math.round(stat.visionTotal / stat.games);
    stat.gold = Math.round(stat.goldTotal / stat.games);
    stat.cs = round(stat.csTotal / stat.games, 1);
    stat.confidence = stat.games >= 12 ? "Haute" : stat.games >= 5 ? "Moyenne" : "Faible";
    stat.score = Math.min(99, Math.round(stat.winrate * 0.72 + Math.min(stat.games * 2.4, 22) + stat.kda * 3 + (stat.priority ? 5 : 0)));
  }

  const { kdaTotal, damageTotal, visionTotal, goldTotal, csTotal, ...clean } = stat;
  return clean;
}

function scoreSort(a: ComboStat, b: ComboStat) {
  return b.score - a.score;
}

function round(n: number, decimals = 0) {
  return Number(n.toFixed(decimals));
}
