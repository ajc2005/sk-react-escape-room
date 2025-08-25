import "./characterCard.css";

const CharacterCard = ({ character }) => {
  return (
    <div key={character.id}> 
      <img src={character.image} alt={character.name} /> 
      <p>Name: {character.name}</p> 
      <p>Species: {character.species}</p> 
      <p>Status: {character.status}</p> 
    </div>
  )
}

export default CharacterCard