import { useEffect, useState } from "react";
import Card from "./Card";

let pokemonNames = ["pikachu", "bulbasaur", "ivysaur", "venusaur", "charmander", "charmeleon", "charizard", "squirtle", "wartortle", "blastoise", "caterpie", "metapod"];

export default function CardContainer({ currentCount, highestCount, onCurrentCountChange, onHighestCountChange }) {
  let [clickedPokemon, setClickedPokemon] = useState(null);
  let [previousPokemon, setPreviousPokemon] = useState([]);
  let [pokemons, setPokemons] = useState(pokemonNames);

  const handleClick = (e) => {
    if (e.target.className === "card") {
      const currentPokemon = e.target.lastChild.textContent;
      setClickedPokemon(currentPokemon);

      if (previousPokemon.includes(currentPokemon)) {
        if (currentCount > highestCount) {
          onHighestCountChange(currentCount);
          onCurrentCountChange(0);
        }

        setPreviousPokemon([]);
      } else  {
        setPreviousPokemon([...previousPokemon, currentPokemon]);
        onCurrentCountChange(currentCount + 1);
      }

      const shuffled = [...pokemonNames].sort(() => 0.5 - Math.random());
      setPokemons(shuffled);
    }
  }
  
  useEffect(() => {
    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, [clickedPokemon, previousPokemon, currentCount, highestCount]);

  return (
    <div className="cards">
      {
        pokemons.map(pokemon => <Card pokemon={pokemon} className="card" key={pokemon}></Card>)
      }
    </div>
  )
}