import axios from "axios";

const API_CHAR = "https://rickandmortyapi.com/api/character";

export const getAllCharacters = async () => {

  try {

    const res = await axios.get(API_CHAR);
    return res.data.results;

  } catch (err) {

    console.error("Error fetching characters: ", err);
    throw err;

  };

};