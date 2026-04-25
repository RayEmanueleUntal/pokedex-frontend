import { useEffect, useState } from "react";
import api from "../api/axios";
import PokemonCard from "../components/PokemonCard";

export default function Home() {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPokemons = async () => {
      try {
        const response = await api.get("/");
        setPokemons(response.data);
      } catch (error) {
        console.error("Error fetching pokemons:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPokemons();
  }, []);

  if (loading)
    return (
      <div className="text-center text-xl mt-20 font-bold animate-pulse text-slate-400">
        Loading Pokédex...
      </div>
    );

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 text-slate-800">
        National Pokédex
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {pokemons.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>
    </div>
  );
}
