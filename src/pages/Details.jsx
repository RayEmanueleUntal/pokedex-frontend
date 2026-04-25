import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import TypeBadge from "../components/TypeBadge";
import StatBar from "../components/StatBar";
import EditModal from "../components/EditModal";

export default function Details() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pokemon, setPokemon] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [spriteIndex, setSpriteIndex] = useState(0); // <-- Added state for sprite carousel
  const audioRef = useRef(null);

  const fetchPokemon = async () => {
    try {
      const response = await api.get(`/${id}`);
      setPokemon(response.data);
    } catch (error) {
      console.error("Error fetching details", error);
    }
  };

  useEffect(() => {
    fetchPokemon();
  }, [id]);

  const handleDelete = async () => {
    if (
      window.confirm(
        `Are you sure you want to release ${pokemon.name} into the wild? This cannot be undone.`,
      )
    ) {
      try {
        await api.delete(`/${id}`);
        navigate("/");
      } catch (error) {
        console.error("Error deleting", error);
      }
    }
  };

  const handleEditSave = async (updatedData) => {
    try {
      await api.patch(`/${id}`, updatedData);
      setIsEditing(false);
      fetchPokemon(); // Refresh data
    } catch (error) {
      console.error("Error updating", error);
    }
  };

  const playCry = () => {
    if (audioRef.current) {
      audioRef.current.volume = 0.2;
      audioRef.current.play();
    }
  };

  if (!pokemon) return <div className="text-center mt-20">Loading...</div>;

  // --- SPRITE CAROUSEL LOGIC ---
  const spriteKeys = [
    "front_default",
    "front_shiny",
    "front_female",
    "front_shiny_female",
    "back_default",
    "back_shiny",
    "back_female",
    "back_shiny_female",
  ];

  // Filter out null or empty URLs
  const availableSprites = spriteKeys
    .map((key) => pokemon[key])
    .filter((url) => url !== null && url !== "");

  const handleNextSprite = () => {
    if (availableSprites.length > 0) {
      setSpriteIndex((prev) => (prev + 1) % availableSprites.length);
    }
  };
  // -----------------------------

  return (
    <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
      {/* Header Section */}
      <div className="bg-slate-50 border-b p-8 flex flex-col md:flex-row items-center justify-between relative">
        <div className="flex items-center gap-6">
          {/* UPDATED IMAGE CONTAINER */}
          <div
            className="w-40 h-40 bg-white rounded-full shadow-inner flex items-center justify-center p-4 border-4 border-slate-100 relative group cursor-pointer"
            onClick={handleNextSprite}
            title="Click to see different sprites"
          >
            {availableSprites.length > 0 ? (
              <img
                src={availableSprites[spriteIndex]}
                alt={`${pokemon.name} sprite`}
                className="w-full h-full object-contain scale-125 group-hover:scale-150 transition-transform duration-300"
              />
            ) : (
              <span className="text-slate-400 font-semibold text-sm">
                No Image
              </span>
            )}

            {/* Sprite counter indicator */}
            {availableSprites.length > 1 && (
              <div className="absolute -bottom-3 text-[10px] font-bold text-slate-500 bg-white px-3 py-1 rounded-full border shadow-sm uppercase tracking-wider">
                Image {spriteIndex + 1} / {availableSprites.length}
              </div>
            )}
          </div>

          <div>
            <div className="text-slate-400 font-bold text-xl mb-1">
              #{String(pokemon.id).padStart(3, "0")}
            </div>
            <h1 className="text-4xl font-extrabold capitalize text-slate-800 mb-3">
              {pokemon.name}
            </h1>
            <div className="flex gap-2">
              {pokemon.types?.map((t) => (
                <TypeBadge key={t} type={t} />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 md:mt-0 flex flex-col gap-3">
          {pokemon.cry_url && (
            <>
              <button
                onClick={playCry}
                className="bg-emerald-100 text-emerald-700 hover:bg-emerald-200 px-6 py-2 rounded-full font-bold flex items-center gap-2 transition-colors"
              >
                ▶ Play Cry
              </button>
              <audio ref={audioRef} src={pokemon.cry_url} />
            </>
          )}
          <div className="flex gap-2">
            <button
              onClick={() => setIsEditing(true)}
              className="bg-blue-100 text-blue-700 hover:bg-blue-200 px-4 py-2 rounded-full font-bold flex-1"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="bg-red-100 text-red-700 hover:bg-red-200 px-4 py-2 rounded-full font-bold flex-1"
            >
              Delete
            </button>
          </div>
        </div>
      </div>

      {/* Body Section */}
      <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Left Column: Info */}
        <div>
          <h3 className="text-xl font-bold mb-4 border-b pb-2">
            Pokédex Entry
          </h3>
          <p className="text-slate-600 text-lg leading-relaxed mb-6 italic bg-slate-50 p-4 rounded-xl border border-slate-100">
            "
            {pokemon.description ||
              "No description available for this Pokémon."}
            "
          </p>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-slate-50 p-4 rounded-xl text-center">
              <span className="block text-slate-400 text-sm font-bold uppercase mb-1">
                Height
              </span>
              <span className="text-xl font-semibold text-slate-800">
                {pokemon.height / 10} m
              </span>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl text-center">
              <span className="block text-slate-400 text-sm font-bold uppercase mb-1">
                Weight
              </span>
              <span className="text-xl font-semibold text-slate-800">
                {pokemon.weight / 10} kg
              </span>
            </div>
          </div>

          <h3 className="text-xl font-bold mb-4 border-b pb-2">Abilities</h3>
          <div className="flex flex-wrap gap-2">
            {pokemon.abilities?.map((ability) => (
              <span
                key={ability}
                className="bg-slate-100 border border-slate-200 text-slate-700 px-4 py-2 rounded-lg font-semibold capitalize"
              >
                {ability}
              </span>
            ))}
          </div>
        </div>

        {/* Right Column: Stats (Game Style) */}
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
          <h3 className="text-xl font-bold mb-6">Base Stats</h3>
          <StatBar label="HP" value={pokemon.hp} />
          <StatBar label="Attack" value={pokemon.attack} />
          <StatBar label="Defense" value={pokemon.defense} />
          <StatBar label="Sp. Atk" value={pokemon.special_attack} />
          <StatBar label="Sp. Def" value={pokemon.special_defense} />
          <StatBar label="Speed" value={pokemon.speed} />

          <div className="mt-6 pt-4 border-t border-slate-200 flex justify-between items-center font-bold text-slate-500">
            <span>Base Experience</span>
            <span className="text-xl text-slate-800">
              {pokemon.base_experience}
            </span>
          </div>
        </div>
      </div>

      {isEditing && (
        <EditModal
          pokemon={pokemon}
          onClose={() => setIsEditing(false)}
          onSave={handleEditSave}
        />
      )}
    </div>
  );
}
