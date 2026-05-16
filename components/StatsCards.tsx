export default function StatsCards({ analysis }: any) {
  const played = analysis?.combos?.filter((c: any) => c.games > 0) ?? [];
  const best = played[0] ?? analysis?.combos?.[0];
  const reliable = played.filter((c: any) => c.games >= 5).length;

  return (
    <section className="stats">
      <div className="card statCard featured">
        <span>Meilleur combo</span>
        <strong>{best ? `${best.carry} + ${best.support}` : "—"}</strong>
        <p>{best?.games ? `${best.winrate}% WR · ${best.games} parties · ${best.confidence}` : "En attente de données réelles"}</p>
      </div>
      <div className="card statCard">
        <span>Winrate duo</span>
        <strong>{analysis?.summary?.winrate ?? "—"}{analysis?.summary?.winrate ? "%" : ""}</strong>
        <p>{analysis ? `${analysis.summary.wins} victoires / ${analysis.summary.duoGames} parties` : "Aucune analyse"}</p>
      </div>
      <div className="card statCard">
        <span>Combos fiables</span>
        <strong>{reliable}</strong>
        <p>5+ parties détectées sur le combo</p>
      </div>
      <div className="card statCard">
        <span>Hors pool</span>
        <strong>{analysis?.offPoolCombos?.length ?? 0}</strong>
        <p>Combos réels non prévus</p>
      </div>
    </section>
  );
}
