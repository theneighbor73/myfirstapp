"use client";

import { useState, useMemo, useEffect } from "react";
import {
  createCategory,
  getParentCategories,
} from "@/modules/category/actions";
import { useCategories } from "@/modules/category/hooks";

export default function CategoryCreationPage() {
  const [isPending, setIsPending] = useState(false);
  const [name, setName] = useState("");
  const [levelType, setLevelType] = useState<"top" | "sub">("top");
  const [search, setSearch] = useState("");
  const [selectedParents, setSelectedParents] = useState<string[]>([]);
  const [parents, setParents] = useState<{ id: string; label: string }[]>([]);
  const [isLoadingParents, setIsLoadingParents] = useState(true);

  const { refreshCategories } = useCategories();

  const loadParents = async () => {
    setIsLoadingParents(true);
    const data = await getParentCategories();
    setParents(data);
    setIsLoadingParents(false);
  };

  useEffect(() => {
    loadParents();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsPending(true);

    try {
      await createCategory({
        name,
        levelType,
        parentRelationIds: levelType === "sub" ? selectedParents : [],
      });

      await refreshCategories();
    } finally {
      setIsPending(false);
      // Optional UX improvements
      setName("");
      setLevelType("top");
      setSelectedParents([]);
      setSearch("");
      await loadParents();
    }
  };

  const filteredParents = useMemo(() => {
    return parents.filter((p) =>
      p.label.toLowerCase().includes(search.toLowerCase())
    );
  }, [parents, search]);

  const toggleParent = (id: string) => {
    setSelectedParents((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6 max-w-xl">
      <h2 className="text-2xl font-semibold">Create Category</h2>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 bg-white p-6 rounded-xl shadow"
      >
        <div>
          <label className="block text-sm font-medium mb-1">
            Category Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border px-3 py-2 rounded"
            placeholder="e.g. Jacket"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Category Level
          </label>
          <select
            value={levelType}
            onChange={(e) => setLevelType(e.target.value as "top" | "sub")}
            className="w-full border px-3 py-2 rounded"
          >
            <option value="top">Top level</option>
            <option value="sub">Sub level</option>
          </select>
        </div>

        {levelType === "sub" && (
          <div className="space-y-3">
            <label className="block text-sm font-medium">
              Attach to parent categories
            </label>

            {/* Search input */}
            <input
              type="text"
              placeholder="Search parent categories..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border px-3 py-2 rounded"
            />

            {/* Parent list */}
            <div className="border rounded max-h-48 overflow-y-auto divide-y">
              {isLoadingParents && (
                <div className="px-3 py-2 text-sm text-gray-500">
                  Loading categories...
                </div>
              )}

              {!isLoadingParents &&
                filteredParents.map((parent) => (
                  <label
                    key={parent.id}
                    className="flex items-center gap-2 px-3 py-2 cursor-pointer hover:bg-gray-50"
                  >
                    <input
                      type="checkbox"
                      checked={selectedParents.includes(parent.id)}
                      onChange={() => toggleParent(parent.id)}
                    />
                    <span className="text-sm">{parent.label}</span>
                  </label>
                ))}

              {!isLoadingParents && filteredParents.length === 0 && (
                <div className="px-3 py-2 text-sm text-gray-500">
                  No results
                </div>
              )}
            </div>

            {/* Selected preview (optional but recommended) */}
            {selectedParents.length > 0 && (
              <div className="text-sm text-gray-600">
                Selected:
                <ul className="list-disc ml-5">
                  {selectedParents.map((id) => {
                    const label = parents.find((p) => p.id === id)?.label;
                    return <li key={id}>{label}</li>;
                  })}
                </ul>
              </div>
            )}
          </div>
        )}

        <button
          type="submit"
          disabled={
            isPending ||
            !name ||
            (levelType === "sub" && selectedParents.length === 0)
          }
          className="w-full px-4 py-2 bg-black text-white rounded
             disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending ? "Creating..." : "Create Category"}
        </button>
      </form>
    </div>
  );
}
