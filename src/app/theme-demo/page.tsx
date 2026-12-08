"use client";

import { useState } from "react";

export default function ThemeDemoPage() {
  const [isDark, setIsDark] = useState(false);

  function toggleTheme() {
    const nextTheme = !isDark;

    setIsDark(nextTheme);

    document.documentElement.classList.toggle(
      "dark",
      nextTheme
    );
  }

  return (
    <main className="grid min-h-screen place-items-center bg-gray-100 p-6 dark:bg-gray-950">

      <div className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-8 dark:border-gray-700 dark:bg-gray-900">

        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Appearance Settings
        </h1>

        <p className="mt-2 text-gray-500 dark:text-gray-400">
          Current theme: {isDark ? "Dark" : "Light"}
        </p>

        <button
          type="button"
          onClick={toggleTheme}
          aria-pressed={isDark}
          className="mt-6 w-full rounded-lg bg-green-700 px-4 py-3 text-white hover:bg-green-800"
        >
          {isDark
            ? "☀ Switch to Light Mode"
            : "☾ Switch to Dark Mode"}
        </button>

      </div>
    </main>
  );
}