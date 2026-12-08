"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

const subscribe = () => () => {};

export default function ThemeInfo() {
  const {
    theme,
    resolvedTheme,
    systemTheme,
  } = useTheme();

  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );

  if (!mounted) {
    return (
      <div className="h-36 animate-pulse rounded-lg bg-gray-100 dark:bg-gray-800 motion-reduce:animate-none" />
    );
  }

  const items = [
    {
      label: "Selected theme",
      value: theme,
    },
    {
      label: "System appearance",
      value: systemTheme,
    },
    {
      label: "Resolved appearance",
      value: resolvedTheme,
    },
  ];

  return (
    <div className="divide-y divide-gray-200 dark:divide-gray-700">

      {items.map((item) => (
        <div
          key={item.label}
          className="flex items-center justify-between gap-4 py-3"
        >
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {item.label}
          </span>

          <span className="rounded-md bg-gray-100 px-3 py-1 text-sm font-medium capitalize text-gray-900 dark:bg-gray-800 dark:text-gray-200">
            {item.value ?? "Unknown"}
          </span>
        </div>
      ))}

    </div>
  );
}