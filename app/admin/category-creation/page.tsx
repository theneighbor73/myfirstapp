import React from "react";

export default function CategoryCreationPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Create Category</h2>

      <form className="space-y-4 max-w-lg bg-white p-6 rounded-xl shadow">
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input
            type="text"
            className="w-full border px-3 py-2 rounded"
            placeholder="Category name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Parent Category
          </label>
          <select className="w-full border px-3 py-2 rounded">
            <option value="">None (Top Level)</option>
            <option value="1">Example Parent</option>
          </select>
        </div>

        <button
          type="submit"
          className="px-4 py-2 bg-black text-white rounded hover:bg-opacity-80"
        >
          Create
        </button>
      </form>
    </div>
  );
}
