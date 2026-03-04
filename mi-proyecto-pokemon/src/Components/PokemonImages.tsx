import React from "react";

interface Props {
  url: string;
}

const PokemonImages: React.FC<Props> = ({ url }) => {
  const id = url.split("/")[6];
  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

  return <img src={imageUrl} alt={`Pokemon ${id}`} className="pokemon-img" />;
};

export default PokemonImages;