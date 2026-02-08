import React from "react";
import MealRecipe from "./Meal-recipe";
import IngredientsList from "./IngredientsList";
import { getRecipeFromMistral } from "./ai";

export default function Main() {
  const [ingredients, setIngredients] = React.useState([]);

  function addIngredient(formData) {
    const newIngredient = formData.get("ingredient");
    setIngredients(function (ingredients) {
      return [...ingredients, newIngredient];
    });
  }

  const [recipeShown, setRecipeShown] = React.useState(null);

  async function toggleRecipeShown() {
    const recipeMarkDown = await getRecipeFromMistral(ingredients);
    console.log(recipeMarkDown);
    setRecipeShown(recipeMarkDown);
  }

  return (
    <main>
      <form onSubmit={addIngredient} className="add-ingredient-form">
        <input
          type="text"
          name="ingredient"
          aria-label="Add ingredient"
          placeholder="Add ingredient"
        />

        <button>Add ingredient</button>
      </form>
      {ingredients.length > 0 ? (
        <IngredientsList
          ingredients={ingredients}
          recipeShown={toggleRecipeShown}
        />
      ) : null}
      {recipeShown ? <MealRecipe recipe={recipeShown} /> : null}
    </main>
  );
}
