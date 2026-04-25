import { useState } from "react";
import { Link } from "react-router-dom";
import TypeBadge from "./TypeBadge";

export default function PokemonCard({ pokemon }) {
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

  const availableSprites = spriteKeys
    .map((key) => pokemon[key])
    .filter((url) => url !== null && url !== "");

  const [spriteIndex, setSpriteIndex] = useState(0);

  const handleNextSprite = (e) => {
    e.preventDefault(); // Prevent link click
    if (availableSprites.length > 0) {
      setSpriteIndex((prev) => (prev + 1) % availableSprites.length);
    }
  };

  return (
    <Link to={`/pokemon/${pokemon.id}`} className="group block">
      <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 overflow-hidden transform hover:-translate-y-1">
        <div className="bg-slate-50 p-6 flex justify-center items-center relative h-48">
          <span className="absolute top-4 right-4 text-slate-300 font-bold text-xl">
            #{String(pokemon.id).padStart(3, "0")}
          </span>
          {availableSprites.length > 0 ? (
            <img
              src={availableSprites[spriteIndex]}
              alt={pokemon.name}
              className="w-32 h-32 object-contain group-hover:scale-110 transition-transform cursor-pointer"
              onClick={handleNextSprite}
            />
          ) : (
            <div className="w-32 h-32 flex items-center justify-center text-slate-400">
              No Image
            </div>
          )}
          {availableSprites.length > 1 && (
            <div className="absolute bottom-2 text-xs text-slate-400 bg-white/80 px-2 py-1 rounded-full">
              Click image to rotate ({spriteIndex + 1}/{availableSprites.length}
              )
            </div>
          )}
        </div>

        <div className="p-5 text-center">
          <h2 className="text-xl font-bold text-slate-800 capitalize mb-3">
            {pokemon.name}
          </h2>
          <div className="flex flex-wrap justify-center gap-2">
            {pokemon.types?.map((type) => (
              <TypeBadge key={type} type={type} />
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
