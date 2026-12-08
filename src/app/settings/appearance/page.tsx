import ThemeSwitcher from
  "@/components/ui/ThemeSwitcher";

import ThemeInfo from
  "@/components/ui/ThemeInfo";

import ProductPreview from
  "@/components/ProductPreview";

export default function AppearancePage() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 dark:bg-gray-950 dark:text-white">

      {/* Header */}

      <header className="border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">

        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">

          <h1 className="text-xl font-bold text-green-700 dark:text-green-400">
            🌿 Tree Shop
          </h1>

          <ThemeSwitcher />

        </div>

      </header>

      {/* Main Content */}

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">

        <div className="mb-8">

          <h2 className="text-3xl font-bold">
            Appearance Settings
          </h2>

          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Customize how Tree Shop looks on your device.
          </p>

        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">

          {/* Settings */}

          <section className="space-y-6">

            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-900">

              <h3 className="text-xl font-semibold">
                Color Theme
              </h3>

              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Select Light, Dark or System appearance.
              </p>

              <div className="mt-6">
                <ThemeSwitcher />
              </div>

            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-900">

              <h3 className="text-xl font-semibold">
                Theme Information
              </h3>

              <div className="mt-4">
                <ThemeInfo />
              </div>

            </div>

          </section>

          {/* Preview */}

          <section className="space-y-4">

            <h3 className="text-xl font-semibold">
              Live Preview
            </h3>

            <p className="text-sm text-gray-500 dark:text-gray-400">
              See how your selected theme affects product cards.
            </p>

            <ProductPreview />

          </section>

        </div>

      </main>

    </div>
  );
}