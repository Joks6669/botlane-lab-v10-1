export default function CoachRoom({ analysis }: any) {
  const diag = getDiagnostic(analysis);
  const identity = getIdentity(analysis);
  const axes = getAxes(analysis);
  const bestReliable = getBestReliable(analysis);

  return (
    <section className="coachRoom" id="coach">
      <div className="card coach">
        <p className="eyebrow">Diagnostic du duo</p>
        <h2>{diag.title}</h2>
        <p>{diag.text}</p>
      </div>

      <div className="card coach blue">
        <p className="eyebrow">Identité botlane</p>
        <h2>{identity}</h2>
        <p>{bestReliable ? `Combo fiable à capitaliser : ${bestReliable.carry} + ${bestReliable.support}.` : "Jouez davantage de parties ensemble pour stabiliser votre identité."}</p>
      </div>

      <div className="card coach">
        <p className="eyebrow">Axes d'entraînement</p>
        <ul>
          {axes.map((axe: string) => <li key={axe}>{axe}</li>)}
        </ul>
      </div>
    </section>
  );
}

function getDiagnostic(analysis: any) {
  if (!analysis?.summary?.duoGames) {
    return { title: "Données en attente", text: "Lancez une analyse pour obtenir un diagnostic réel basé sur vos parties ensemble." };
  }
  const wr = analysis.summary.winrate ?? 0;
  const games = analysis.summary.duoGames;
  const offPoolGames = (analysis.offPoolCombos ?? []).reduce((n: number, c: any) => n + c.games, 0);
  const reliable = (analysis.combos ?? []).filter((c: any) => c.games >= 5);
  if (wr >= 60 && games >= 10) return { title: "Duo très performant", text: `Vous affichez ${wr}% de winrate sur ${games} parties. Le prochain objectif est de transformer vos meilleurs combos en plan de draft répétable.` };
  if (wr >= 50 && reliable.length >= 2) return { title: "Duo solide et exploitable", text: "Vous avez déjà plusieurs signaux fiables. Priorité : identifier les drafts qui marchent selon la file et éviter les combos à faible échantillon." };
  if (offPoolGames >= 3) return { title: "Pool encore trop dispersé", text: `${offPoolGames} partie(s) ont été jouées hors pool. Décidez si ces combos doivent rejoindre le pool ou être évités pour clarifier votre progression.` };
  return { title: "Duo à structurer", text: "Votre base est encore en construction. Stabilisez 2 combos confort, 1 combo engage et 1 combo scaling avant de tirer des conclusions fortes." };
}

function getIdentity(analysis: any) {
  const played = analysis?.combos?.filter((c: any) => c.games > 0) ?? [];
  if (!played.length) return "Identité non définie";
  const styles = new Map<string, number>();
  for (const c of played) styles.set(c.style, (styles.get(c.style) ?? 0) + c.games);
  const dominant = Array.from(styles.entries()).sort((a, b) => b[1] - a[1])[0]?.[0];
  if (dominant === "Scaling") return "Botlane scaling / late game";
  if (dominant === "All-in") return "Botlane agressive / engage";
  if (dominant === "Poke") return "Botlane pression / poke";
  if (dominant === "Teamfight") return "Botlane teamfight";
  if (dominant === "Hors pool") return "Botlane expérimentale / dispersée";
  return `Botlane ${dominant}`;
}

function getAxes(analysis: any) {
  if (!analysis?.summary?.duoGames) return ["Lancer une analyse complète.", "Sauvegarder votre pool principal.", "Prioriser 2 à 3 combos avant la prochaine session."];
  const axes = [];
  const wr = analysis.summary.winrate ?? 0;
  const games = analysis.summary.duoGames;
  const offPoolGames = (analysis.offPoolCombos ?? []).reduce((n: number, c: any) => n + c.games, 0);
  const top = (analysis.combos ?? []).find((c: any) => c.games > 0);
  const traps = (analysis.combos ?? []).filter((c: any) => c.games >= 3 && (c.winrate ?? 0) < 45);
  if (wr < 50) axes.push("Réduire les drafts improvisées et répéter vos combos les plus stables.");
  if (games < 20) axes.push("Augmenter l'échantillon : 20+ parties duo rendent les conclusions plus fiables.");
  if (offPoolGames > 0) axes.push(`Clarifier les combos hors pool : ${offPoolGames} partie(s) hors plan détectée(s).`);
  if (top && top.games < 10) axes.push(`Continuer à tester ${top.carry} + ${top.support} avant de le considérer comme un vrai main combo.`);
  if (traps.length) axes.push(`Surveiller ${traps[0].carry} + ${traps[0].support} : volume suffisant mais winrate faible.`);
  axes.push("Définir un combo confort, un combo engage et un combo scaling.");
  axes.push("Comparer les performances par file : Solo/Duo, Flex et Normales.");
  return axes.slice(0, 5);
}

function getBestReliable(analysis: any) {
  const played = analysis?.combos?.filter((c: any) => c.games >= 5) ?? [];
  return played.sort((a: any, b: any) => b.score - a.score)[0];
}
