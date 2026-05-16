import { NextResponse } from "next/server";
import { getMatch, queueName } from "@/lib/riot";
import { comboId } from "@/lib/pool";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const matchIds: string[] = Array.isArray(body.matchIds) ? body.matchIds.slice(0, 6) : [];
    const adcPuuid = String(body.adcPuuid ?? "");
    const supportPuuid = String(body.supportPuuid ?? "");
    const poolIds: string[] = Array.isArray(body.poolIds) ? body.poolIds : [];

    if (!matchIds.length || !adcPuuid || !supportPuuid) {
      return NextResponse.json({ error: "Données du lot incomplètes." }, { status: 400 });
    }

    const matches = [];

    for (const id of matchIds) {
      const raw = await getMatch(id);
      const participants = raw.info?.participants ?? [];

      const adc = participants.find((p: any) => p.puuid === adcPuuid);
      const support = participants.find((p: any) => p.puuid === supportPuuid);

      if (!adc || !support) continue;
      if (adc.teamId !== support.teamId) continue;

      const idCombo = comboId(adc.championName, support.championName);

      matches.push({
        matchId: raw.metadata?.matchId ?? id,
        date: new Date(raw.info.gameCreation).toISOString(),
        queue: queueName(raw.info.queueId),
        durationMin: Math.round((raw.info.gameDuration ?? 0) / 60),
        patch: String(raw.info.gameVersion ?? "").split(".").slice(0, 2).join("."),
        carry: adc.championName,
        support: support.championName,
        comboId: idCombo,
        inPool: poolIds.includes(idCombo),
        win: Boolean(adc.win),
        kills: (adc.kills ?? 0) + (support.kills ?? 0),
        deaths: (adc.deaths ?? 0) + (support.deaths ?? 0),
        assists: (adc.assists ?? 0) + (support.assists ?? 0),
        damage: (adc.totalDamageDealtToChampions ?? 0) + (support.totalDamageDealtToChampions ?? 0),
        vision: (adc.visionScore ?? 0) + (support.visionScore ?? 0),
        gold: (adc.goldEarned ?? 0) + (support.goldEarned ?? 0),
        cs: (adc.totalMinionsKilled ?? 0) + (adc.neutralMinionsKilled ?? 0),
        kdaCarry: `${adc.kills ?? 0}/${adc.deaths ?? 0}/${adc.assists ?? 0}`,
        kdaSupport: `${support.kills ?? 0}/${support.deaths ?? 0}/${support.assists ?? 0}`,
      });
    }

    return NextResponse.json({ matches });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erreur inconnue.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
