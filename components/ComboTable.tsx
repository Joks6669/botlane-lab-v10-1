export default function ComboTable({ analysis }: any) {
  const combos = analysis?.combos ?? [];
  return (
    <section className="card comboTable" id="combos">
      <p className="eyebrow">Combos</p>
      <h2>Pool + hors pool</h2>
      {!combos.length && <p className="message">Les combos apparaîtront après analyse.</p>}
      <div className="comboRows">
        {combos.map((combo: any) => (
          <article key={combo.id} className={combo.inPool ? "comboRow" : "comboRow offPool"}>
            <div>
              <strong>{combo.carry} + {combo.support}</strong>
              <span>{combo.inPool ? "Pool" : "Hors pool"} · {combo.style}</span>
            </div>
            <Badge value={combo.confidence} />
            <Mini label="Fiabilité" value={reliabilityText(combo)} />
            <Mini label="Parties" value={combo.games} />
            <Mini label="WR" value={combo.winrate ? `${combo.winrate}%` : "—"} />
            <Mini label="Score" value={combo.score} />
          </article>
        ))}
      </div>
    </section>
  );
}
function Mini({ label, value }: any) { return <div className="mini"><strong>{value}</strong><span>{label}</span></div>; }
function Badge({ value }: any) { return <span className={`badge ${String(value).toLowerCase()}`}>{value}</span>; }
function reliabilityText(combo: any) {
  if (!combo.games) return "Théorique";
  if (combo.games >= 25) return "Très fiable";
  if (combo.games >= 10) return "Fiable";
  if (combo.games >= 3) return "Moyen";
  return "Faible";
}
