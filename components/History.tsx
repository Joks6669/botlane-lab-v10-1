export default function History({ analysis }: any) {
  const history = analysis?.history ?? [];

  return (
    <section className="card history" id="historique">
      <p className="eyebrow">Historique</p>
      <h2>Parties détectées ensemble</h2>

      {!history.length && <p className="message">Aucune partie duo chargée.</p>}

      <div className="historyRows">
        {history.map((m: any) => (
          <div key={m.matchId} className={m.inPool ? "historyRow" : "historyRow offPool"}>
            <div>
              <strong>{m.carry} + {m.support}</strong>
              <span>{new Date(m.date).toLocaleDateString("fr-FR")} · {m.queue} · patch {m.patch} · {m.durationMin} min</span>
            </div>
            <b className={m.win ? "win" : "loss"}>{m.win ? "Victoire" : "Défaite"}</b>
            <span>{m.kdaCarry} / {m.kdaSupport}</span>
            <span>{m.inPool ? "Pool" : "Hors pool"}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
