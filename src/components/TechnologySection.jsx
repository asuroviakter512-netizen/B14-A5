
import { useEffect, useState } from "react";
import technologiesData from "../data/technologies.json";
import TechnologyCard from "./TechnologyCard";
import YourStack from "./YourStack";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function TechnologySection() {
  const [technologies, setTechnologies] = useState([]);
  const [stack, setStack] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  // Load technology data from JSON
  useEffect(() => {
    const loadTechnologies = async () => {
      try {
        setLoading(true);

        // Simulate a short loading period
        await new Promise((resolve) => setTimeout(resolve, 300));

        setTechnologies(technologiesData);
      } catch (error) {
        console.error("Failed to load technologies:", error);
        toast.error("Failed to load technologies!");
      } finally {
        setLoading(false);
      }
    };

    loadTechnologies();
  }, []);

  // Get unique categories
  const categories = [
    "All",
    ...new Set(technologies.map((technology) => technology.category)),
  ];

  // Search and category filtering
  const filteredTechnologies = technologies.filter((technology) => {
    const matchesSearch =
      technology.name.toLowerCase().includes(search.toLowerCase()) ||
      technology.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || technology.category === category;

    return matchesSearch && matchesCategory;
  });

  // Add technology
  const handleAdd = (technology) => {
    const alreadyAdded = stack.some(
      (item) => item.id === technology.id
    );

    if (alreadyAdded) {
      toast.warning(`${technology.name} is already in your stack!`);
      return;
    }

    setStack((previousStack) => [...previousStack, technology]);
    toast.success(`${technology.name} added to your stack!`);
  };

  // Remove one technology
  const handleRemove = (id) => {
    const removedTechnology = stack.find((item) => item.id === id);

    setStack((previousStack) =>
      previousStack.filter((item) => item.id !== id)
    );

    if (removedTechnology) {
      toast.info(`${removedTechnology.name} removed from your stack!`);
    }
  };

  // Remove all technologies
  const handleRemoveAll = () => {
    if (stack.length === 0) return;

    setStack([]);
    toast.success("Your stack has been cleared!");
  };

  return (
    <section
      id="technologies"
      className="scroll-mt-20 bg-slate-50 px-5 py-20 lg:px-8"
    >
      <ToastContainer
        position="top-right"
        autoClose={2500}
        newestOnTop
        theme="light"
      />

      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12 text-center">
          <p className="font-bold uppercase tracking-widest text-pink-600">
            Explore The Ecosystem
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Discover Your{" "}
            <span className="brand-text">Tech Stack</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            Explore popular development tools and technologies.
            Select your favorites and build a toolkit that matches
            your development goals.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">

          <div className="relative w-full md:max-w-md">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-slate-400">
              ⌕
            </span>

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search technologies..."
              className="w-full rounded-full border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-pink-400 focus:bg-white focus:ring-2 focus:ring-pink-100"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  category === item
                    ? "brand-gradient text-white shadow-md"
                    : "bg-slate-100 text-slate-600 hover:bg-pink-50 hover:text-pink-600"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Technology Grid and Stack Sidebar */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">

          {/* Technology Cards */}
          <div className="lg:col-span-2">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-slate-800">
                Available Technologies
              </h3>

              <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-bold text-purple-700">
                {filteredTechnologies.length} Results
              </span>
            </div>

            {loading ? (
              <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl bg-white">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-pink-100 border-t-pink-500"></div>
                <p className="mt-4 font-semibold text-slate-500">
                  Loading technologies...
                </p>
              </div>
            ) : filteredTechnologies.length === 0 ? (
              <div className="rounded-2xl bg-white px-5 py-16 text-center">
                <div className="text-4xl">🔍</div>
                <h3 className="mt-4 text-lg font-bold text-slate-800">
                  No Technologies Found
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  Try another search or choose a different category.
                </p>
                <button
                  onClick={() => {
                    setSearch("");
                    setCategory("All");
                  }}
                  className="mt-5 rounded-full brand-gradient px-5 py-2 text-sm font-bold text-white"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-2">
                {filteredTechnologies.map((technology) => (
                  <TechnologyCard
                    key={technology.id}
                    technology={technology}
                    isAdded={stack.some(
                      (item) => item.id === technology.id
                    )}
                    onAdd={handleAdd}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Your Stack Sidebar */}
          <div className="lg:col-span-1">
            <YourStack
              stack={stack}
              onRemove={handleRemove}
              onRemoveAll={handleRemoveAll}
            />
          </div>

        </div>
      </div>
    </section>
  );
}
