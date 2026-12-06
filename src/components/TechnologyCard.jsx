
export default function TechnologyCard({
  technology,
  isAdded,
  onAdd,
}) {
  const {
    name,
    category,
    description,
    icon,
    rating,
    difficulty,
    badge,
  } = technology;

  return (
    <div className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-pink-200 hover:shadow-xl">

      {/* Icon and Badge */}
      <div className="flex items-start justify-between">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-slate-50 p-2">
          <img
            src={icon}
            alt={`${name} logo`}
            className="h-full w-full object-contain"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>

        <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-orange-600">
          {badge}
        </span>
      </div>

      {/* Technology Information */}
      <div className="mt-5 flex-1">
        <h3 className="text-xl font-bold text-slate-900 transition group-hover:text-pink-600">
          {name}
        </h3>

        <p className="mt-3 min-h-20 text-sm leading-6 text-slate-500">
          {description}
        </p>

        {/* Category and Difficulty */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-600">
            {category}
          </span>

          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
            {difficulty}
          </span>
        </div>
      </div>

      {/* Rating */}
      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-sm font-semibold text-slate-700">
          ⭐ {rating}
        </span>

        <button
          onClick={() => onAdd(technology)}
          disabled={isAdded}
          className={`rounded-full px-4 py-2 text-sm font-bold transition ${
            isAdded
              ? "cursor-not-allowed bg-green-100 text-green-700"
              : "brand-gradient text-white shadow-sm hover:-translate-y-0.5 hover:shadow-md"
          }`}
        >
          {isAdded ? "✓ Added to Stack" : "+ Add to Stack"}
        </button>
      </div>
    </div>
  );
}
