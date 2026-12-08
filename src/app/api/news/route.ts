import { NextResponse } from "next/server";
import { applyNewsWindow, fetchStockNews } from "@/lib/news";
import { analyzeNewsLayer } from "@/lib/research/news-materiality";
import { RESEARCH_VERSION } from "@/lib/research/analyze-market";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

export async function GET(req: Request) {
  const url = new URL(req.url);
  const symbol = (url.searchParams.get("symbol") ?? "").trim().toUpperCase();
  if (!/^[A-Z0-9][A-Z0-9.\-]{0,23}$/.test(symbol)) {
    return NextResponse.json({ error: "Indica um símbolo de ação válido." }, { status: 400 });
  }
  const hours = Number(url.searchParams.get("hours") ?? 72);
  if (![24, 48, 72].includes(hours)) return NextResponse.json({ error: "A janela tem de ser 24, 48 ou 72 horas." }, { status: 400 });
  const feed = await fetchStockNews({ symbol }, url.searchParams.get("refresh") === "1");
  const windowed = applyNewsWindow(feed, hours);
  return NextResponse.json(
    { ...windowed, materiality: analyzeNewsLayer(windowed.articles), version: RESEARCH_VERSION },
    { headers: { "Cache-Control": "no-store" } },
  );
}
