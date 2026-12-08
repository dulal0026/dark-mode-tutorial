"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

import { cn } from "@/lib/utils";

const themes = [
  {
    value: "light",
    label: "Light",
    icon: "☀",
  },
  {
    value: "dark",
    label: "Dark",
    icon: "☾",
  },
  {
    value: "system",
    label: "System",
    icon: "▣",
  },
] as const;

const subscribe = () => () => {};

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className="h-11 w-64 max-w-full animate-pulse rounded-xl bg-gray-200 dark:bg-gray-800 motion-reduce:animate-none"
      />
    );
  }

  return (
    <div
      role="group"
      aria-label="Appearance settings"
      className="inline-flex flex-wrap gap-1 rounded-xl border border-gray-200 bg-gray-100 p-1 dark:border-gray-700 dark:bg-gray-800"
    >
      {themes.map((item) => {
        const isSelected = theme === item.value;

        return (
          <button
            key={item.value}
            type="button"
            aria-pressed={isSelected}
            onClick={() => setTheme(item.value)}
            className={cn(
              "flex cursor-pointer items-center gap-2",
              "rounded-lg px-3 py-2",
              "text-sm font-medium transition-colors",
              "focus-visible:outline-2",
              "focus-visible:outline-green-600",

              isSelected
                ? "bg-white text-green-700 shadow-sm dark:bg-gray-700 dark:text-green-400"
                : "text-gray-600 hover:bg-gray-200 dark:text-gray-400 dark:hover:bg-gray-700"
            )}
          >
            <span aria-hidden="true">
              {item.icon}
            </span>

            {item.label}
          </button>
        );
      })}
    </div>
  );
}