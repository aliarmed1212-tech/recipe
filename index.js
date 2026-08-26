function foodRecipe() {
    const recipeRef = document.querySelector("#recipe");
    const recipeDevRef = document.querySelector("#recipediv");

    const recipeName = recipeRef.value.trim();

    if (!recipeName) {
        recipeDevRef.innerHTML = "<p>Please enter a recipe name.</p>";
        return;
    }

    recipeDevRef.innerHTML = "<p>Searching for recipe...</p>";

    const url =
        "https://www.themealdb.com/api/json/v1/1/search.php?s=" +
        encodeURIComponent(recipeName);

    fetch(url)
        .then((response) => {
            console.log("Status:", response.status);

            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }

            return response.json();
        })
        .then((data) => {
            console.log("API Response:", data);

            if (!data || !data.meals || data.meals.length === 0) {
                recipeDevRef.innerHTML = "<h3>Recipe not found!</h3>";
                return;
            }

            const meal = data.meals[0];

            let ingredients = "";

            for (let i = 1; i <= 20; i++) {
                const ingredient = meal[`strIngredient${i}`];
                const measure = meal[`strMeasure${i}`];

                if (ingredient && ingredient.trim() !== "") {
                    ingredients += `
                        <li>
                            ${measure ? measure.trim() : ""} 
                            ${ingredient.trim()}
                        </li>
                    `;
                }
            }

            recipeDevRef.innerHTML = `
                <div class="recipe">

                    <h2>${meal.strMeal}</h2>

                    <img
                        src="${meal.strMealThumb}"
                        alt="${meal.strMeal}"
                        width="300"
                    >

                    <h3>Recipe Information</h3>

                    <p>
                        <strong>Category:</strong>
                        ${meal.strCategory || "N/A"}
                    </p>

                    <p>
                        <strong>Cuisine / Area:</strong>
                        ${meal.strArea || "N/A"}
                    </p>

                    <p>
                        <strong>Recipe ID:</strong>
                        ${meal.idMeal}
                    </p>

                    <h3>Ingredients</h3>

                    <ul>
                        ${ingredients}
                    </ul>

                    <h3>Cooking Instructions</h3>

                    <p>
                        ${meal.strInstructions || "No instructions available."}
                    </p>

                    <h3>Recipe Video</h3>

                    ${
                        meal.strYoutube
                            ? `
                                <a
                                    href="${meal.strYoutube}"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Watch on YouTube
                                </a>
                            `
                            : "<p>No YouTube video available.</p>"
                    }

                </div>
            `;
        })
        .catch((error) => {
            console.error("Fetch Error:", error);

            recipeDevRef.innerHTML = `
                <h3>Unable to find recipe.</h3>
                <p>Please check your internet connection or try again later.</p>
            `;
        });
}
