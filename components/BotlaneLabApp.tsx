"use client";

import { useMemo, useState } from "react";
import Sidebar from "@/components/Sidebar";
import Hero from "@/components/Hero";
import SyncPanel from "@/components/SyncPanel";
import PoolBuilder from "@/components/PoolBuilder";
import StatsCards from "@/components/StatsCards";
import CoachRoom from "@/components/CoachRoom";
import TierList from "@/components/TierList";
import Charts from "@/components/Charts";
import ComboTable from "@/components/ComboTable";
import History from "@/components/History";
import { DEFAULT_ADC_POOL, DEFAULT_SUPPORT_POOL, comboId } from "@/lib/pool";
import { buildAnalysis } from "@/lib/analyze";

export default function BotlaneLabApp() {
  const [adcName, setAdcName] = useState("PepitoGT");
  const [adcTag, setAdcTag] = useState("");
  const [supportName, setSupportName] = useState("Joks");
  const [supportTag, setSupportTag] = useState("");
  const [range, setRange] = useState("recent");
  const [count, setCount] = useState("20");
  const [queueFilter, setQueueFilter] = useState("all");

  const [poolAdc, setPoolAdc] = useState<string[]>(DEFAULT_ADC_POOL);
  const [poolSupport, setPoolSupport] = useState<string[]>(DEFAULT_SUPPORT_POOL);
  const [priorities, setPriorities] = useState<string[]>([]);

  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState({ done: 0, total: 0 });
  const [message, setMessage] = useState("");

  const poolIds = useMemo(() => {
    return poolAdc.flatMap((adc) => poolSupport.map((support) => comboId(adc, support)));
  }, [poolAdc, poolSupport]);

  async function analyze() {
    setLoading(true);
    setAnalysis(null);
    setMessage("Préparation de la liste des matchs...");
    setProgress({ done: 0, total: 0 });

    try {
      const prepRes = await fetch("/api/riot/prepare", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ adcName, adcTag, supportName, supportTag, range, count: Number(count), queueFilter }),
      });

      const prep = await prepRes.json();
      if (!prepRes.ok) throw new Error(prep.error ?? "Erreur de préparation.");

      const ids: string[] = prep.matchIds ?? [];
      const duoMatches: any[] = [];

      setProgress({ done: 0, total: ids.length });
      setMessage(`${ids.length} matchs à scanner.`);

      for (let i = 0; i < ids.length; i += 6) {
        const lot = ids.slice(i, i + 6);

        const batchRes = await fetch("/api/riot/batch", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            matchIds: lot,
            adcPuuid: prep.adc.puuid,
            supportPuuid: prep.support.puuid,
            poolIds,
          }),
        });

        const batch = await batchRes.json();
        if (!batchRes.ok) throw new Error(batch.error ?? "Erreur sur un lot.");

        duoMatches.push(...(batch.matches ?? []));

        const done = Math.min(i + 6, ids.length);
        setProgress({ done, total: ids.length });
        setMessage(`${done}/${ids.length} matchs scannés · ${duoMatches.length} parties duo trouvées.`);

        if (done < ids.length) await wait(8500);
      }

      const result = buildAnalysis(duoMatches, ids.length, poolAdc, poolSupport, priorities);
      setAnalysis(result);
      localStorage.setItem("botlane-lab-v10-analysis", JSON.stringify(result));
      localStorage.setItem("botlane-lab-v101-analysis", JSON.stringify(result));
      setMessage(`Analyse terminée : ${result.summary.duoGames} parties duo trouvées.`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Erreur inconnue.");
    } finally {
      setLoading(false);
    }
  }

  function saveProfiles() {
    localStorage.setItem("botlane-lab-v10-profiles", JSON.stringify({ adcName, adcTag, supportName, supportTag }));
    setMessage("Riot ID sauvegardés localement.");
  }

  function loadProfiles() {
    const raw = localStorage.getItem("botlane-lab-v10-profiles");
    if (!raw) return setMessage("Aucun Riot ID sauvegardé.");
    const data = JSON.parse(raw);
    setAdcName(data.adcName ?? "PepitoGT");
    setAdcTag(data.adcTag ?? "");
    setSupportName(data.supportName ?? "Joks");
    setSupportTag(data.supportTag ?? "");
    setMessage("Riot ID chargés.");
  }

  function loadLastAnalysis() {
    const raw = localStorage.getItem("botlane-lab-v101-analysis") || localStorage.getItem("botlane-lab-v10-analysis");
    if (!raw) {
      setMessage("Aucune analyse sauvegardée dans ce navigateur.");
      return;
    }

    try {
      const saved = JSON.parse(raw);
      setAnalysis(saved);
      setMessage("Dernière analyse rechargée localement.");
    } catch {
      setMessage("Impossible de recharger la dernière analyse.");
    }
  }

  function savePool() {
    localStorage.setItem("botlane-lab-v10-pool", JSON.stringify({ poolAdc, poolSupport, priorities }));
    setMessage("Pool sauvegardé localement.");
  }

  function loadPool() {
    const raw = localStorage.getItem("botlane-lab-v10-pool");
    if (!raw) return setMessage("Aucun pool sauvegardé.");
    const data = JSON.parse(raw);
    setPoolAdc(Array.isArray(data.poolAdc) ? data.poolAdc : DEFAULT_ADC_POOL);
    setPoolSupport(Array.isArray(data.poolSupport) ? data.poolSupport : DEFAULT_SUPPORT_POOL);
    setPriorities(Array.isArray(data.priorities) ? data.priorities : []);
    setMessage("Pool chargé.");
  }

  return (
    <div className="appShell">
      <Sidebar />

      <main className="main">
        <section className="topGrid">
          <Hero />
          <SyncPanel
            adcName={adcName}
            setAdcName={setAdcName}
            adcTag={adcTag}
            setAdcTag={setAdcTag}
            supportName={supportName}
            setSupportName={setSupportName}
            supportTag={supportTag}
            setSupportTag={setSupportTag}
            range={range}
            setRange={setRange}
            count={count}
            setCount={setCount}
            queueFilter={queueFilter}
            setQueueFilter={setQueueFilter}
            analyze={analyze}
            loading={loading}
            progress={progress}
            message={message}
            saveProfiles={saveProfiles}
            loadProfiles={loadProfiles}
            loadLastAnalysis={loadLastAnalysis}
          />
        </section>

        <StatsCards analysis={analysis} />
        <PoolBuilder
          poolAdc={poolAdc}
          setPoolAdc={setPoolAdc}
          poolSupport={poolSupport}
          setPoolSupport={setPoolSupport}
          priorities={priorities}
          setPriorities={setPriorities}
          savePool={savePool}
          loadPool={loadPool}
        />
        <CoachRoom analysis={analysis} />
        <TierList analysis={analysis} />
        <Charts analysis={analysis} />
        <ComboTable analysis={analysis} />
        <History analysis={analysis} />
      </main>
    </div>
  );
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
