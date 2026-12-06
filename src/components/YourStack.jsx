
export default function YourStack({
  stack,
  onRemove,
  onRemoveAll,
}) {
  return (
    <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-24">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">
            Your Stack
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Build your perfect toolkit
          </p>
        </div>

        <div className="flex h-11 w-11 items-center justify-center rounded-xl brand-gradient text-lg font-bold text-white">
          {stack.length}
        </div>
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-slate-700">
            {stack.length} Technology Selected
          </p>

          {stack.length > 0 && (
            <button
              onClick={onRemoveAll}
              className="text-xs font-bold text-red-500 transition hover:text-red-700"
            >
              Remove All
            </button>
          )}
        </div>

        {/* Empty State */}
        {stack.length === 0 ? (
          <div className="py-12 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-50 text-3xl">
              🧰
            </div>

            <h3 className="mt-4 font-bold text-slate-800">
              Your Stack is Empty
            </h3>

            <p className="mx-auto mt-2 max-w-52 text-sm leading-6 text-slate-500">
              Choose your favorite technologies and add them to your stack.
            </p>
          </div>
        ) : (
          /* Selected Items */
          <div className="mt-4 flex flex-col gap-3">
            {stack.map((technology) => (
              <div
                key={technology.id}
                className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white p-2">
                  <img
                    src={technology.icon}
                    alt={technology.name}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <h4 className="truncate text-sm font-bold text-slate-800">
                    {technology.name}
                  </h4>

                  <p className="mt-1 text-xs text-slate-500">
                    {technology.category}
                  </p>
                </div>

                <button
                  onClick={() => onRemove(technology.id)}
                  aria-label={`Remove ${technology.name}`}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-lg text-slate-400 transition hover:bg-red-100 hover:text-red-600"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="mt-5 rounded-xl bg-gradient-to-r from-orange-50 via-pink-50 to-purple-50 p-4">
        <p className="text-xs leading-5 text-slate-600">
          💡 Tip: Combine frontend, backend and database technologies to create a balanced development stack.
        </p>
      </div>
    </aside>
  );
}
