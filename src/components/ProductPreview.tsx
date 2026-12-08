export default function ProductPreview() {
  return (
    <article className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-900">

      <div className="grid h-40 place-items-center bg-green-100 dark:bg-green-950">
        <span className="text-7xl">
          🌳
        </span>
      </div>

      <div className="space-y-3 p-5">

        <span className="inline-flex rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800 dark:bg-green-950 dark:text-green-300">
          In Stock
        </span>

        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          Premium Mango Tree
        </h2>

        <p className="text-sm text-gray-500 dark:text-gray-400">
          Premium quality fruit tree for your garden.
        </p>

        <p className="text-2xl font-bold text-green-700 dark:text-green-400">
          ৳850
        </p>

        <button
          type="button"
          className="w-full rounded-lg bg-green-700 px-4 py-3 font-medium text-white transition-colors hover:bg-green-800"
        >
          Add to Cart
        </button>

      </div>

    </article>
  );
}