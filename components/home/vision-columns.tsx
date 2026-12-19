"use client";

import { useState } from "react";

type VisionItem = {
  index: string;
  title: string;
  copy: string;
};

export function VisionColumns({ items }: { items: readonly VisionItem[] }) {
  const [active, setActive] = useState<string>(items[0]?.index ?? "01");

  return (
    <ol className="vision-list">
      {items.map((item) => {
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
