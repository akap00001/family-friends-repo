"use client";
import { FaRegStar } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import useFavorites from "../store/favorite";

const Favorite = ({ id, breed }) => {
  const { favorites, setFavorite, removeFavorite } = useFavorites();
  //   console.log(favorites);
  if (favorites.some((favorite) => favorite.id === id)) {
    return (
      <button
        onClick={() => {
          removeFavorite(id);
        }}
      >
        <FaStar color="#ffffff" />
      </button>
    );
  } else {
    return (
      <button
        onClick={() => {
          //   console.log(favorites);
          setFavorite(id, breed);
        }}
      >
        <FaRegStar color="#ffffff" />
      </button>
    );
  }
};

export default Favorite;
