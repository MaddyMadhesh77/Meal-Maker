export default function IngredientsList(props) {
  const ingredientsListItems = props.ingredients.map((ingredient) => (
    <li key={ingredient}>{ingredient}</li>
  ));

  return (
    <section>
      <h2>Ingredients on hand:</h2>
      <ul className="ingredients-list">{ingredientsListItems}</ul>
      {props.ingredients.length > 3 ? (
        <div className="get-recipe-container">
          <div className="content-wrapper">
            <h3>Ready for the Recipe</h3>
            <p className="para">
              Here is a recipe that uses the ingredients you have on hand:
            </p>
          </div>
          <button onClick={props.recipeShown} className="recipe-button">
            Get a recipe
          </button>
        </div>
      ) : null}
    </section>
  );
}
