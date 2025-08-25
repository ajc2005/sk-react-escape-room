import { useState, useEffect } from "react";
import { getAllCharacters } from "../../service/characterService";
import CharacterCard from "../../components/CharacterCard/CharacterCard";
import "./characters.css";

const Characters = () => {

  const [characters, setCharacter] = useState([]);

  useEffect(() => { 

    const getCharactersFromAPI = async () => {
      
      try { 

        const data = await getAllCharacters();
        setCharacter(data);

      } catch (err) { console.error("Error fetching characters: ", err); };

    };

    getCharactersFromAPI();
  
  }, []);

  return (
    <>
      <h1>Lista de personajes</h1>
      <div>
        {characters.map((char) => (
          <CharacterCard key={char.id} character={char} />
        ))}
      </div>
    </>
  );
  
};

export default Characters