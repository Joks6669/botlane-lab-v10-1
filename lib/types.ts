export type RiotAccount = {
  puuid: string;
  gameName: string;
  tagLine: string;
};

export type DuoMatch = {
  matchId: string;
  date: string;
  queue: string;
  durationMin: number;
  patch: string;
  carry: string;
  support: string;
  comboId: string;
  inPool: boolean;
  win: boolean;
  kills: number;
  deaths: number;
  assists: number;
  damage: number;
  vision: number;
  gold: number;
  cs: number;
  kdaCarry: string;
  kdaSupport: string;
};

export type ComboStat = {
  id: string;
  carry: string;
  support: string;
  inPool: boolean;
  priority: boolean;
  games: number;
  wins: number;
  winrate: number | null;
  kda: number | null;
  damage: number | null;
  vision: number | null;
  gold: number | null;
  cs: number | null;
  score: number;
  confidence: "Théorique" | "Faible" | "Moyenne" | "Haute";
  style: string;
};

export type Analysis = {
  summary: {
    scanned: number;
    duoGames: number;
    wins: number;
    winrate: number | null;
    date: string;
  };
  combos: ComboStat[];
  poolCombos: ComboStat[];
  offPoolCombos: ComboStat[];
  history: DuoMatch[];
  charts: {
    timeline: Array<{ date: string; games: number; wins: number; winrate: number }>;
    queues: Array<{ queue: string; games: number; wins: number; winrate: number }>;
    topCombos: ComboStat[];
  };
};
