"use client";

import { useOptimistic, useTransition } from "react";
import type { LeadStatus as Status } from "@/lib/supabase";
import { setLeadStatus } from "./actions";
import styles from "./admin.module.css";
import { statuses } from "./statuses";

/** Where a lead has got to. It moves at once, and is saved behind it. */
export function LeadStatus({ id, status }: { id: string; status: Status }) {
  const [now, setNow] = useOptimistic(status);
  const [, start] = useTransition();

  return (
    <fieldset className={styles.status}>
      <legend className="visuallyHidden">Status</legend>
      {statuses.map(({ id: value, label }) => (
        <label key={value}>
          <input
            type="radio"
            name="status"
            value={value}
            checked={now === value}
            onChange={() =>
              start(async () => {
                setNow(value);
                await setLeadStatus(id, value);
              })
            }
          />
          {label}
        </label>
      ))}
    </fieldset>
  );
}
