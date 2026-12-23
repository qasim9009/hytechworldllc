"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** What the website has around every page, and the admin app does without: header, menu, footer. */
export function OnSite({ children }: { children: ReactNode }) {
  return usePathname().startsWith("/admin") ? null : children;
}
