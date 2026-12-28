import type { ReactNode } from "react";
import { requireAdmin } from "@/lib/admin";
import { KeepFresh } from "../KeepFresh";
import { Tabs } from "../Tabs";

export default async function SignedInLayout({ children }: { children: ReactNode }) {
  const { db } = await requireAdmin();
  const [leads, taps] = await Promise.all([
    db.from("leads").select("id", { count: "exact", head: true }).eq("status", "new"),
    db.from("taps").select("id", { count: "exact", head: true }).eq("seen", false),
  ]);
  const fresh = { leads: leads.count ?? 0, taps: taps.count ?? 0 };

  return (
    <>
      {children}
      <Tabs fresh={fresh} />
      <KeepFresh waiting={fresh.leads + fresh.taps} />
    </>
  );
}
