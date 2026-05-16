import { NextResponse } from "next/server";
import { getAccount, getMatchIds } from "@/lib/riot";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const adcName = String(body.adcName ?? "").trim();
    const adcTag = String(body.adcTag ?? "").trim();
    const supportName = String(body.supportName ?? "").trim();
    const supportTag = String(body.supportTag ?? "").trim();

    if (!adcName || !adcTag || !supportName || !supportTag) {
      return NextResponse.json({ error: "Renseigne les deux Riot ID complets." }, { status: 400 });
    }

    const adc = await getAccount(adcName, adcTag);
    const support = await getAccount(supportName, supportTag);
    const matchIds = await getMatchIds(adc.puuid, String(body.range ?? "recent"), Number(body.count ?? 20), String(body.queueFilter ?? "all"));

    return NextResponse.json({ adc, support, matchIds });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erreur inconnue.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
