export default function MealDetailPage({params}) {
    return(
        <main>
            {params.mealSlug === 'recipe-1' ? <h1>This is the recipe for meal One</h1> : params.mealSlug === 'recipe-2' ? <h1>This is the recipe for Meal Two</h1> : <h1>This is the recipe for other meals</h1>}
        </main>
    )
}