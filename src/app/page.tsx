import ThemeSwitcher from
  "@/components/ui/ThemeSwitcher";

export default function ThemeDemoPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-gray-100 p-6 dark:bg-gray-950">

      <div className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-white">

        <h1 className="text-2xl font-bold">
          Appearance Settings
        </h1>

        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Select your preferred theme.
        </p>

        <div className="mt-6">
          <ThemeSwitcher />
        </div>

      </div>

    </main>
  );
}