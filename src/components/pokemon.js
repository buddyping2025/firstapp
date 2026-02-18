import { useState, useEffect } from "react";

function Pokemon() {
  const [pokemon, setPokemon] = useState(null);

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
      .then(res => res.json())
      .then(data => setPokemon(data));
 
  }, []);

  return (
    <div>
      {pokemon ? <h1>{pokemon.name}</h1> : "Loading..."}
    </div>
  );
}


export default Pokemon;
