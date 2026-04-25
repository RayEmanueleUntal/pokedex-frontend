import { useState } from "react";

export default function EditModal({ pokemon, onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: pokemon.name,
    description: pokemon.description || "",
    weight: pokemon.weight || 0,
    height: pokemon.height || 0,
    base_experience: pokemon.base_experience || 0,
    abilities: pokemon.abilities ? pokemon.abilities.join(", ") : "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      weight: Number(formData.weight),
      height: Number(formData.height),
      base_experience: Number(formData.base_experience),
      abilities: formData.abilities
        .split(",")
        .map((a) => a.trim())
        .filter(Boolean),
    };
    onSave(payload);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-2xl p-6 w-full max-w-lg shadow-2xl">
        <h2 className="text-2xl font-bold mb-4">Edit Pokémon</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full border p-2 rounded h-24"
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1">Weight</label>
              <input
                type="number"
                name="weight"
                value={formData.weight}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Height</label>
              <input
                type="number"
                name="height"
                value={formData.height}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">
                Base Exp.
              </label>
              <input
                type="number"
                name="base_experience"
                value={formData.base_experience}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">
              Abilities (comma-separated)
            </label>
            <input
              type="text"
              name="abilities"
              value={formData.abilities}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-slate-500 hover:bg-slate-100 rounded font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-500 text-white rounded font-semibold hover:bg-blue-600"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
