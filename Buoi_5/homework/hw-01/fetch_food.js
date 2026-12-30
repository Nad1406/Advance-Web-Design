async function fetchFoodData() {
  try {
    const response = await fetch("https://dummyjson.com/recipes?limit=5");

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const { recipes } = await response.json();

    recipes.forEach(({ id, name, cuisine, caloriesPerServing, ingredients }) => {
      console.log(`ID: ${id}`);
      console.log(`Name: ${name}`);
      console.log(`Cuisine: ${cuisine}`);
      console.log(`Calories: ${caloriesPerServing} kcal`);
      console.log(`Ingredients: ${ingredients.join(", ")}`);
      console.log("-----------------------------");
    });
  } catch (error) {
    console.error("Error fetching food data:", error);
  }
}

fetchFoodData();
