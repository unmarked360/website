"use client";

import { useState } from "react";
import { VISION } from "@/lib/site";

export function VisionColumns() {
  const [active, setActive] = useState<string>(VISION[0].index);

  return (
    <ol className="vision-list">
      {VISION.map((item) => {
        const open = active === item.index;
        return (
          <li key={item.index}>
            <button
              type="button"
              className={open ? "vision-card is-open" : "vision-card"}
              aria-expanded={open}
              onClick={() => setActive(item.index)}
            >
              <span className="vision-index">{item.index}</span>
              <span className="vision-card-title">{item.title}</span>
              <span className="vision-card-copy">{item.copy}</span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
