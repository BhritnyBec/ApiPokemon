import React, { useEffect, useState } from "react";
import PokemonImages from "./Components/PokemonImages";
import PokemonNames from "./Components/PokemonNames";
import "./App.css";

interface Pokemon {
  name: string;
  url: string;
}

function App() {
  const [pokemon, setPokemon] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=20")
      .then((res) => res.json())
      .then((data) => {
        setPokemon(data.results);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching Pokémon:", error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="container">
      <h1 className="title">Api de pokemon en react brillos</h1>

      {loading ? (
        <div className="loader"></div>
      ) : (
        <div className="grid">
          {pokemon.map((poke) => (
            <div key={poke.name} className="card">
              <PokemonImages url={poke.url} />
              <PokemonNames name={poke.name} url={poke.url} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;