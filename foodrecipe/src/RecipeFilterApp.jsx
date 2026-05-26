
import "./App.css";
import recipeData from "./recipeData";
import { useState } from "react";

const RecipeFilterApp = () => {

  // STATES
  const [count, setCount] = useState(0);
  const [selectedRating, setSelectedRating] = useState(4.0);
  const [search, setSearch] = useState("");

  // FILTER RECIPES
  const filteredRecipes = recipeData.filter((recipe) => {

    // SEARCH FILTER
    const matchesSearch =
      recipe.name
        .toLowerCase()
        .includes(search.toLowerCase());

    // RATING FILTER
    const matchesRating =
      recipe.rating >= selectedRating;

    return matchesSearch && matchesRating;
  });

  // TOTAL RATING SUM
  const sum = filteredRecipes.reduce((acc, recipe) => {
    return acc + recipe.rating;
  }, 0);

  // AVERAGE RATING
  const avgrating =
    filteredRecipes.length > 0
      ? (sum / filteredRecipes.length).toFixed(2)
      : 0;

  return (
    <>

      {/* HEADER */}
      <div>

        <h1>🍽️ Recipe Explorer</h1>

        <div className="features">


          {/* RATING FILTER */}
          <div>

            <label htmlFor="ratings">
              Filter By Rating:
            </label>

            <select
              id="ratings"
              value={selectedRating}
              onChange={(e) =>
                setSelectedRating(Number(e.target.value))
              }
            >

              <option value="4.0">4.0+</option>
              <option value="4.3">4.3+</option>
              <option value="4.5">4.5+</option>
              <option value="4.7">4.7+</option>
              <option value="4.9">4.9+</option>

            </select>

          </div>

          {/* CART */}
          <p>
            🛒 Cart Items: {count}
          </p>

        </div>

        {/* STATS */}
        <p>
          ⭐ Average Rating: {avgrating}
          {" "}
          ({filteredRecipes.length} recipes)
        </p>

      </div>

      {/* RECIPE CARDS */}
      <div className="recipes-container">

        {filteredRecipes.length > 0 ? (

          filteredRecipes.map((recipe) => (

            <div
              className="recipe-card"
              key={recipe.id}
            >

              <img
                src={recipe.image}
                className="recipe-image"
                alt={recipe.name}
              />

              <div className="content">

                <p className="image-title">
                  {recipe.name}
                </p>

                <p>
                  🍽️ Cuisine:
                  <span> {recipe.cuisine}</span>
                </p>

                <p>
                  ⭐ Rating:
                  <span> {recipe.rating}</span>

                  <span>
                    {" "}
                    ({recipe.reviewCount} reviews)
                  </span>
                </p>

                <button
                  onClick={() =>
                    setCount((prev) => prev + 1)
                  }
                >
                  Add to Cart
                </button>

              </div>

            </div>

          ))

        ) : (

          <h2>
            ❌ No recipes found
          </h2>

        )}

      </div>

    </>
  );
};

export default RecipeFilterApp;