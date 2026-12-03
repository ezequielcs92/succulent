import { NextResponse } from "next/server";
import { hasSupabaseEnv } from "@/lib/env";
import { createPublicClient } from "@/lib/supabase/public";

/*
 * Daily ping called by Vercel Cron (vercel.json). Supabase's free plan pauses a project after
 * 7 days without activity, which took the panel down on 2026-12-03; one cheap read a day keeps
 * it awake. Vercel sends `Authorization: Bearer $CRON_SECRET` when that variable is set.
 */
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  if (!hasSupabaseEnv()) return NextResponse.json({ ok: false, reason: "supabase not configured" }, { status: 503 });

  const { count, error } = await createPublicClient().from("products").select("id", { count: "exact", head: true });
  if (error) {
    console.error(`[keepalive] ${error.message}`);
    return NextResponse.json({ ok: false, error: error.message }, { status: 502 });
  }
  return NextResponse.json({ ok: true, products: count, at: new Date().toISOString() });
}
