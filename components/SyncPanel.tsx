export default function SyncPanel({
  adcName, setAdcName, adcTag, setAdcTag,
  supportName, setSupportName, supportTag, setSupportTag,
  range, setRange, count, setCount, queueFilter, setQueueFilter,
  analyze, loading, progress, message, saveProfiles, loadProfiles, loadLastAnalysis
}: any) {
  const pct = progress.total ? Math.round((progress.done / progress.total) * 100) : 0;

  return (
    <section className="card syncPanel" id="sync">
      <h2>Synchronisation Riot</h2>

      <div className="inputRow">
        <input value={adcName} onChange={(e) => setAdcName(e.target.value)} placeholder="Pseudo ADC/APC" />
        <input value={adcTag} onChange={(e) => setAdcTag(e.target.value)} placeholder="TAG" />
      </div>

      <div className="inputRow">
        <input value={supportName} onChange={(e) => setSupportName(e.target.value)} placeholder="Pseudo support" />
        <input value={supportTag} onChange={(e) => setSupportTag(e.target.value)} placeholder="TAG" />
      </div>

      <select value={range} onChange={(e) => setRange(e.target.value)}>
        <option value="recent">Parties récentes</option>
        <option value="season2026">Saison 2026 complète</option>
      </select>

      {range === "recent" && (
        <select value={count} onChange={(e) => setCount(e.target.value)}>
          <option value="20">20 dernières parties</option>
          <option value="50">50 dernières parties</option>
          <option value="100">100 dernières parties</option>
        </select>
      )}

      <select value={queueFilter} onChange={(e) => setQueueFilter(e.target.value)}>
        <option value="all">Toutes les files</option>
        <option value="ranked_solo">Classée Solo/Duo</option>
        <option value="ranked_flex">Classée Flex</option>
        <option value="normal_draft">Normale Draft</option>
        <option value="normal_blind">Normale Blind</option>
      </select>

      <button className="primary" onClick={analyze} disabled={loading}>
        {loading ? "Analyse en cours..." : "Lancer l'analyse V10.1"}
      </button>

      <div className="secondaryActions">
        <button onClick={loadLastAnalysis}>Recharger dernière analyse</button>
        <button onClick={saveProfiles}>Sauvegarder les Riot ID</button>
        <button onClick={loadProfiles}>Charger les Riot ID</button>
      </div>

      {progress.total > 0 && (
        <div className="progress">
          <div><span style={{ width: `${pct}%` }} /></div>
          <p>{progress.done}/{progress.total} matchs scannés · {pct}%</p>
        </div>
      )}

      {message && <p className="message">{message}</p>}
    </section>
  );
}
