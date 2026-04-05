  // Recipe Database
        const recipes = [
            {
                name: "Shrimp Scampi",
                description: "Garlicky shrimp in white wine butter sauce",
                image: "images/shrimp-scampi.jpg",
                difficulty: "Easy",
                category: "Seafood",
                prepTime: "10 min",
                cookTime: "15 min",
                servings: "2 people",
                rating: 4.8,
                reviews: 356,
                ingredients: [
                    "400g large shrimp, peeled",
                    "300g linguine pasta",
                    "6 cloves garlic, minced",
                    "1/2 cup white wine",
                    "4 tablespoons butter",
                    "2 tablespoons olive oil",
                    "Fresh parsley, chopped",
                    "Lemon juice and zest",
                    "Red pepper flakes"
                ],
                instructions: [
                    "Cook linguine according to package directions. Reserve 1 cup pasta water.",
                    "Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.",
                    "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.",
                    "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.",
                    "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.",
                    "Garnish with parsley, lemon zest, and serve immediately."
                ],
                nutrition: {
                    calories: "520 kcal",
                    protein: "36g",
                    carbs: "54g",
                    fat: "18g",
                    fiber: "3g",
                    sodium: "620mg"
                },
                tips: [
                    "Don't overcook shrimp - they cook very quickly",
                    "Use good quality white wine for best flavor",
                    "Toss pasta in sauce for maximum flavor absorption",
                    "Add extra lemon for bright, fresh taste"
                ]
            },
            {
                name: "Chicken Tikka Masala",
                description: "Creamy tomato curry with tender chicken",
                image: "images/chicken-tikka.jpg",
                difficulty: "Medium",
                category: "Indian",
                prepTime: "20 min",
                cookTime: "30 min",
                servings: "4 people",
                rating: 4.9,
                reviews: 523,
                ingredients: [
                    "500g chicken breast, cubed",
                    "1 cup plain yogurt",
                    "2 tablespoons tikka masala paste",
                    "1 large onion, diced",
                    "4 cloves garlic, minced",
                    "1 inch ginger, grated",
                    "400g tomato sauce",
                    "1 cup heavy cream",
                    "Fresh cilantro",
                    "Basmati rice for serving"
                ],
                instructions: [
                    "Marinate chicken in yogurt and half the tikka paste for 30 minutes.",
                    "Heat oil in a large pan, add chicken and cook until golden. Remove and set aside.",
                    "In the same pan, sauté onions until soft. Add garlic and ginger, cook for 2 minutes.",
                    "Add remaining tikka paste and tomato sauce. Simmer for 10 minutes.",
                    "Stir in cream and return chicken to the pan. Simmer for 5-7 minutes.",
                    "Garnish with cilantro and serve with basmati rice."
                ],
                nutrition: {
                    calories: "650 kcal",
                    protein: "42g",
                    carbs: "38g",
                    fat: "35g",
                    fiber: "4g",
                    sodium: "890mg"
                },
                tips: [
                    "Marinate chicken longer for deeper flavor",
                    "Use full-fat yogurt for best results",
                    "Adjust spice level to your preference",
                    "Perfect with naan bread"
                ]
            },
            {
                name: "Beef Tacos",
                description: "Spicy ground beef in crispy taco shells",
                image: "images/beef-tacos.jpg",
                difficulty: "Easy",
                category: "Mexican",
                prepTime: "15 min",
                cookTime: "20 min",
                servings: "3 people",
                rating: 4.7,
                reviews: 412,
                ingredients: [
                    "500g ground beef",
                    "1 packet taco seasoning",
                    "12 taco shells",
                    "2 cups lettuce, shredded",
                    "2 tomatoes, diced",
                    "1 cup cheddar cheese, shredded",
                    "1 cup sour cream",
                    "Salsa for serving",
                    "Jalapeños (optional)"
                ],
                instructions: [
                    "Brown ground beef in a large skillet over medium-high heat.",
                    "Add taco seasoning and water according to package directions. Simmer for 5 minutes.",
                    "Warm taco shells in the oven according to package instructions.",
                    "Fill each shell with seasoned beef.",
                    "Top with lettuce, tomatoes, cheese, and sour cream.",
                    "Serve with salsa and jalapeños if desired."
                ],
                nutrition: {
                    calories: "580 kcal",
                    protein: "32g",
                    carbs: "45g",
                    fat: "28g",
                    fiber: "5g",
                    sodium: "740mg"
                },
                tips: [
                    "Make your own taco seasoning for fresher taste",
                    "Don't overfill shells to prevent breaking",
                    "Try soft tortillas as an alternative",
                    "Add guacamole for extra creaminess"
                ]
            },
            {
                name: "Margherita Pizza",
                description: "Classic Italian pizza with fresh mozzarella",
                image: "images/margherita-pizza.jpg",
                difficulty: "Medium",
                category: "Italian",
                prepTime: "90 min",
                cookTime: "12 min",
                servings: "2 people",
                rating: 4.9,
                reviews: 687,
                ingredients: [
                    "Pizza dough (homemade or store-bought)",
                    "200g tomato sauce",
                    "250g fresh mozzarella",
                    "Fresh basil leaves",
                    "2 tablespoons olive oil",
                    "2 cloves garlic, minced",
                    "Salt and pepper to taste",
                    "Parmesan cheese (optional)"
                ],
                instructions: [
                    "Preheat oven to 250°C (480°F). If using a pizza stone, heat it in the oven.",
                    "Roll out pizza dough to desired thickness on a floured surface.",
                    "Spread tomato sauce evenly over the dough, leaving a border for the crust.",
                    "Tear mozzarella into pieces and distribute over the sauce.",
                    "Drizzle with olive oil and season with salt and pepper.",
                    "Bake for 10-12 minutes until crust is golden and cheese is bubbly.",
                    "Top with fresh basil leaves and serve immediately."
                ],
                nutrition: {
                    calories: "720 kcal",
                    protein: "28g",
                    carbs: "82g",
                    fat: "30g",
                    fiber: "4g",
                    sodium: "980mg"
                },
                tips: [
                    "Use a pizza stone for crispier crust",
                    "Don't overload with toppings",
                    "Let dough come to room temperature before rolling",
                    "Fresh mozzarella makes all the difference"
                ]
            },
            {
                name: "Pad Thai",
                description: "Sweet and tangy Thai rice noodles",
                image: "images/pad-thai.jpg",
                difficulty: "Medium",
                category: "Asian",
                prepTime: "25 min",
                cookTime: "15 min",
                servings: "3 people",
                rating: 4.8,
                reviews: 445,
                ingredients: [
                    "250g rice noodles",
                    "200g shrimp or chicken",
                    "3 eggs",
                    "3 tablespoons tamarind paste",
                    "2 tablespoons fish sauce",
                    "2 tablespoons sugar",
                    "Bean sprouts",
                    "Crushed peanuts",
                    "Lime wedges",
                    "Green onions, chopped"
                ],
                instructions: [
                    "Soak rice noodles in warm water for 30 minutes. Drain and set aside.",
                    "Mix tamarind paste, fish sauce, and sugar to make the sauce.",
                    "Heat oil in a wok, scramble eggs and set aside.",
                    "Stir-fry protein until cooked, add noodles and sauce.",
                    "Toss everything together, cooking for 3-4 minutes.",
                    "Add bean sprouts, eggs, and half the peanuts.",
                    "Serve with lime wedges, remaining peanuts, and green onions."
                ],
                nutrition: {
                    calories: "590 kcal",
                    protein: "34g",
                    carbs: "68g",
                    fat: "20g",
                    fiber: "3g",
                    sodium: "1120mg"
                },
                tips: [
                    "Don't oversoak the noodles",
                    "Have all ingredients ready before cooking",
                    "Cook on high heat for best results",
                    "Adjust sweetness and tanginess to taste"
                ]
            }
        ];

        // Current recipe index
        let currentRecipeIndex = 0;

        // Function to display recipe by index
        function displayRecipe(index) {
            const recipe = recipes[index];
            
            // Update basic info
            document.getElementById('recipe-name').textContent = recipe.name;
            document.getElementById('recipe-description').textContent = recipe.description;
            document.getElementById('difficulty-badge').textContent = recipe.difficulty;
            document.getElementById('category-badge').textContent = recipe.category;
            document.getElementById('prep-time-display').textContent = recipe.prepTime;
            document.getElementById('cook-time-display').textContent = recipe.cookTime;
            document.getElementById('servings-display').textContent = recipe.servings;
            document.getElementById('rating-average').textContent = recipe.rating;
            document.getElementById('rating-quantity').textContent = `(${recipe.reviews} reviews)`;
            
            // Check if total time > 45 minutes
            const prepMinutes = parseInt(recipe.prepTime);
            const cookMinutes = parseInt(recipe.cookTime);
            const totalTime = prepMinutes + cookMinutes;
            
            if (totalTime > 45) {
                document.getElementById('time-warning').classList.remove('d-none');
            } else {
                document.getElementById('time-warning').classList.add('d-none');
            }
            
            // Update ingredients
            const ingredientsList = document.getElementById('ingredients-list');
            ingredientsList.innerHTML = recipe.ingredients.map((ingredient, index) => `
                <li class="ingredient-item">
                    <div class="ingredient-number">${index + 1}</div>
                    <span class="text-secondary">${ingredient}</span>
                </li>
            `).join('');
            
            // Update instructions
            const instructionsList = document.getElementById('instructions-list');
            instructionsList.innerHTML = recipe.instructions.map((instruction, index) => `
                <div class="instruction-item">
                    <div class="instruction-number">${index + 1}</div>
                    <div class="pt-2">
                        <p class="text-secondary mb-0">${instruction}</p>
                    </div>
                </div>
            `).join('');
            
            // Update nutrition
            document.getElementById('calories-value').textContent = recipe.nutrition.calories;
            document.getElementById('protein-value').textContent = recipe.nutrition.protein;
            document.getElementById('carbs-value').textContent = recipe.nutrition.carbs;
            document.getElementById('fat-value').textContent = recipe.nutrition.fat;
            document.getElementById('fiber-value').textContent = recipe.nutrition.fiber;
            document.getElementById('sodium-value').textContent = recipe.nutrition.sodium;
            
            // Update tips
            const tipsList = document.getElementById('tips-list');
            tipsList.innerHTML = recipe.tips.map(tip => `
                <div class="tip-item">
                    <i class="fas fa-circle-check text-warning fs-5 me-3 mt-1"></i>
                    <p class="text-secondary mb-0">${tip}</p>
                </div>
            `).join('');
        }
        
        // Function to display random recipe
        function displayRandomRecipe() {
            let randomIndex;
            do {
                randomIndex = Math.floor(Math.random() * recipes.length);
            } while (randomIndex === currentRecipeIndex && recipes.length > 1);
            
            currentRecipeIndex = randomIndex;
            displayRecipe(currentRecipeIndex);
        }
        
        // Initialize - Don't call displayRandomRecipe on load, let the HTML show first recipe
        // The HTML already shows Shrimp Scampi which is recipes[0]
        
        // Try Another Recipe button
        document.getElementById('try-another-btn').addEventListener('click', displayRandomRecipe);