import ReactMarkDown from "react-markdown"

export default function MealRecipe(props){
    return( 
    <section className="suggested-recipe-container">
        <h2>Ched Recommends:</h2>
        <ReactMarkDown>{props.recipe}</ReactMarkDown>
    </section>)
}
