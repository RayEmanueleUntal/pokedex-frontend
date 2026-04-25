import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function Create() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // Initialize with sensible defaults for a new Pokemon
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    weight: 0,
    height: 0,
    base_experience: 0,
    hp: 0,
    attack: 0,
    defense: 0,
    special_attack: 0,
    special_defense: 0,
    speed: 0,
    front_default: "",
    abilities: "",
    types: "",
    cry_url: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Format data to match API expectations
    const payload = {
      ...formData,
      weight: Number(formData.weight),
      height: Number(formData.height),
      base_experience: Number(formData.base_experience),
      hp: Number(formData.hp),
      attack: Number(formData.attack),
      defense: Number(formData.defense),
      special_attack: Number(formData.special_attack),
      special_defense: Number(formData.special_defense),
      speed: Number(formData.speed),
      // Set all other sprites to null for simplicity in custom creation
      front_shiny: null,
      front_female: null,
      front_shiny_female: null,
      back_default: null,
      back_shiny: null,
      back_female: null,
      back_shiny_female: null,
      abilities: formData.abilities
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      types: formData.types
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    };

    try {
      await api.post("/", payload);
      navigate("/");
    } catch (error) {
      console.error("Error creating Pokemon", error);
      alert("Failed to create Pokémon. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 rounded-3xl shadow-lg border border-slate-100">
      <h1 className="text-3xl font-extrabold text-slate-800 mb-8 flex items-center gap-3">
        <span className="w-4 h-8 bg-red-500 rounded-full inline-block"></span>
        Register New Pokémon
      </h1>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Info */}
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
          <h2 className="text-xl font-bold mb-4">Basic Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1 text-slate-600">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-red-500 outline-none"
                required
                placeholder="e.g. Pikablue"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1 text-slate-600">
                Image URL (front_default)
              </label>
              <input
                type="url"
                name="front_default"
                value={formData.front_default}
                onChange={handleChange}
                className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-red-500 outline-none"
                placeholder="https://..."
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-1 text-slate-600">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="w-full border p-3 rounded-xl h-24 focus:ring-2 focus:ring-red-500 outline-none"
                required
                placeholder="Flavor text..."
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1 text-slate-600">
                Types (comma-separated)
              </label>
              <input
                type="text"
                name="types"
                value={formData.types}
                onChange={handleChange}
                className="w-full border p-3 rounded-xl"
                placeholder="water, electric"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1 text-slate-600">
                Abilities (comma-separated)
              </label>
              <input
                type="text"
                name="abilities"
                value={formData.abilities}
                onChange={handleChange}
                className="w-full border p-3 rounded-xl"
                placeholder="static, huge power"
              />
            </div>
          </div>
        </div>

        {/* Physical Traits */}
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-1 text-slate-600">
              Weight (hg)
            </label>
            <input
              type="number"
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              className="w-full border p-3 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1 text-slate-600">
              Height (dm)
            </label>
            <input
              type="number"
              name="height"
              value={formData.height}
              onChange={handleChange}
              className="w-full border p-3 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1 text-slate-600">
              Base Exp.
            </label>
            <input
              type="number"
              name="base_experience"
              value={formData.base_experience}
              onChange={handleChange}
              className="w-full border p-3 rounded-xl"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
          <h2 className="text-xl font-bold mb-4">Base Stats</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              "hp",
              "attack",
              "defense",
              "special_attack",
              "special_defense",
              "speed",
            ].map((stat) => (
              <div key={stat}>
                <label className="block text-sm font-semibold mb-1 text-slate-600 capitalize">
                  {stat.replace("_", " ")}
                </label>
                <input
                  type="number"
                  name={stat}
                  value={formData[stat]}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-xl"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Media */}
        <div>
          <label className="block text-sm font-semibold mb-1 text-slate-600">
            Cry Audio URL (.ogg or .mp3)
          </label>
          <input
            type="url"
            name="cry_url"
            value={formData.cry_url}
            onChange={handleChange}
            className="w-full border p-3 rounded-xl"
            placeholder="https://..."
          />
        </div>

        <button
          disabled={loading}
          type="submit"
          className="w-full bg-red-500 hover:bg-red-600 text-white font-bold text-lg py-4 rounded-xl transition-colors shadow-lg"
        >
          {loading ? "Registering..." : "Register to Pokédex"}
        </button>
      </form>
    </div>
  );
}
