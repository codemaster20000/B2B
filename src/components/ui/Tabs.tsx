"use client";

import { useId, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";

export type TabItem = {
  id: string;
  label: string;
  content: ReactNode;
};

type TabsProps = {
  items: TabItem[];
  label: string;
};

export function Tabs({ items, label }: TabsProps) {
  const [activeId, setActiveId] = useState(items[0]?.id);
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeItem = items.find((item) => item.id === activeId) ?? items[0];

  function selectTab(index: number) {
    const item = items[index];
    if (!item) return;

    setActiveId(item.id);
    tabRefs.current[index]?.focus();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      selectTab((index + 1) % items.length);
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectTab((index - 1 + items.length) % items.length);
    }

    if (event.key === "Home") {
      event.preventDefault();
      selectTab(0);
    }

    if (event.key === "End") {
      event.preventDefault();
      selectTab(items.length - 1);
    }
  }

  if (!activeItem) return null;

  return (
    <div className="tabs">
      <div aria-label={label} className="tab-list" role="tablist">
        {items.map((item, index) => {
          const isActive = item.id === activeItem.id;
          const tabId = `${baseId}-${item.id}-tab`;
          const panelId = `${baseId}-${item.id}-panel`;

          return (
            <button
              aria-controls={panelId}
              aria-selected={isActive}
              className="tab"
              id={tabId}
              key={item.id}
              onClick={() => setActiveId(item.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              ref={(element) => { tabRefs.current[index] = element; }}
              role="tab"
              tabIndex={isActive ? 0 : -1}
              type="button"
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <div aria-labelledby={`${baseId}-${activeItem.id}-tab`} className="tab-panel" id={`${baseId}-${activeItem.id}-panel`} role="tabpanel">
        {activeItem.content}
      </div>
    </div>
  );
}
