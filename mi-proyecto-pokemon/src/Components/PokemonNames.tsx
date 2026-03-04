import React from "react";

interface Props {
  name: string;
  url: string;
}

const PokemonNames: React.FC<Props> = ({ name, url }) => {
  const id = url.split("/")[6];

  return (
    <div>
      <h3>{name.toUpperCase()}</h3>
      <p># {id}</p>
    </div>
  );
};

export default PokemonNames;