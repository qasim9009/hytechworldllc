import type { ReactNode } from "react";
import { requireAdmin } from "@/lib/admin";
import { KeepFresh } from "../KeepFresh";
import { Tabs } from "../Tabs";

export default async function SignedInLayout({ children }: { children: ReactNode }) {
  const { db } = await requireAdmin();
  const { count } = await db
    .from("leads")
    .select("id", { count: "exact", head: true })
    .eq("status", "new");

  return (
    <>
      {children}
      <Tabs newLeads={count ?? 0} />
      <KeepFresh newLeads={count ?? 0} />
    </>
  );
}
