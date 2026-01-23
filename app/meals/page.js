import Link from "next/link"

export default function MealsPage() {
    return(
        <main>
            <h1>This is The Meals Page</h1>
            <p><Link href='/meals/recipe-1'>First Meal</Link></p>
            <p><Link href='/meals/recipe-2'>Second Meal</Link></p>
        </main>
    )
}