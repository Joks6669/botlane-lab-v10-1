export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brandIcon">BL</div>
        <div>
          <strong>Botlane Lab</strong>
          <span>V10.1 · Coach duo français</span>
        </div>
      </div>

      <nav>
        <a href="#accueil">Accueil</a>
        <a href="#sync">Synchronisation</a>
        <a href="#pool">Pool Builder</a>
        <a href="#coach">Coach Room</a>
        <a href="#combos">Combos</a>
        <a href="#historique">Historique</a>
      </nav>

      <div className="sideCard">
        <span>Objectif V10.1</span>
        <p>Polish, tier list, fiabilité des combos et Coach Room plus intelligente.</p>
      </div>
    </aside>
  );
}
