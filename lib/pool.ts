export const ADC_CHAMPIONS = [
  "Twitch", "Jinx", "Zeri", "Senna", "Seraphine", "Kai'Sa", "Ashe", "Xayah",
  "Caitlyn", "Lucian", "Ezreal", "Varus", "Sivir", "Aphelios", "Miss Fortune",
  "Tristana", "Samira", "Nilah", "Draven", "Kog'Maw"
];

export const SUPPORT_CHAMPIONS = [
  "Yuumi", "Nami", "Leona", "Maokai", "Seraphine", "Rakan", "Thresh", "Braum",
  "Nautilus", "Lulu", "Milio", "Janna", "Renata Glasc", "Blitzcrank", "Alistar",
  "Rell", "Pyke", "Karma", "Morgana", "Lux"
];

export const DEFAULT_ADC_POOL = ["Twitch", "Jinx", "Zeri", "Senna", "Seraphine"];
export const DEFAULT_SUPPORT_POOL = ["Yuumi", "Nami", "Leona", "Maokai", "Seraphine"];

export function comboId(carry: string, support: string) {
  return `${normalizeChampion(carry)}-${normalizeChampion(support)}`;
}

export function normalizeChampion(name: string) {
  return String(name)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

export function comboStyle(carry: string, support: string) {
  const engage = ["Leona", "Nautilus", "Rell", "Alistar", "Rakan", "Thresh", "Maokai"];
  const enchanters = ["Yuumi", "Nami", "Lulu", "Milio", "Janna", "Renata Glasc", "Karma"];
  const scaling = ["Twitch", "Jinx", "Zeri", "Kog'Maw", "Aphelios"];
  const poke = ["Ezreal", "Varus", "Caitlyn", "Ashe", "Seraphine", "Lux"];

  if (scaling.includes(carry) && enchanters.includes(support)) return "Scaling";
  if (engage.includes(support)) return "All-in";
  if (poke.includes(carry) || poke.includes(support)) return "Poke";
  if (carry === "Seraphine" || support === "Seraphine") return "Teamfight";
  return "Équilibré";
}

export function theoreticalScore(carry: string, support: string, priority: boolean) {
  let score = 62;
  const style = comboStyle(carry, support);

  if (style === "Scaling") score += 12;
  if (style === "All-in") score += 10;
  if (style === "Teamfight") score += 9;
  if (style === "Poke") score += 6;
  if (priority) score += 8;

  if (carry === "Senna" && support === "Seraphine") score += 6;
  if (carry === "Seraphine" && support === "Maokai") score += 8;
  if (carry === "Jinx" && support === "Leona") score += 5;
  if (carry === "Twitch" && support === "Yuumi") score += 8;

  return Math.min(99, score);
}
