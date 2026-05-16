export default function TierList({ analysis }: any) {
  const combos = analysis?.combos ?? [];
  const played = combos.filter((c: any) => c.games > 0);
  const tiers = {
    "S — À spam": played.filter((c: any) => getTier(c) === "S"),
    "A — Très bon": played.filter((c: any) => getTier(c) === "A"),
    "B — Situationnel": played.filter((c: any) => getTier(c) === "B"),
    "À éviter / à retester": played.filter((c: any) => getTier(c) === "TRAP"),
  };
  return (
    <section className="card tierList">
      <p className="eyebrow">Tier list personnelle</p>
      <h2>Ce que votre duo devrait jouer en priorité</h2>
      {!played.length && <p className="message">La tier list apparaîtra après une analyse Riot.</p>}
      <div className="tiers">
        {Object.entries(tiers).map(([label, list]: any) => (
          <div className="tierColumn" key={label}>
            <h3>{label}</h3>
            {!list.length && <p className="emptyTier">Aucun combo pour l’instant.</p>}
            {list.map((combo: any) => (
              <article className="tierItem" key={combo.id}>
                <div>
                  <strong>{combo.carry} + {combo.support}</strong>
                  <span>{combo.games} parties · {combo.winrate ?? "—"}% WR · {reliabilityText(combo)}</span>
                </div>
                <b>{combo.score}</b>
              </article>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
function getTier(combo: any) {
  if (combo.games >= 3 && (combo.winrate ?? 0) < 45) return "TRAP";
  if (combo.score >= 86 && combo.games >= 3) return "S";
  if (combo.score >= 75) return "A";
  return "B";
}
function reliabilityText(combo: any) {
  if (combo.games >= 25) return "Très fiable";
  if (combo.games >= 10) return "Fiable";
  if (combo.games >= 3) return "Signal moyen";
  return "Signal faible";
}
