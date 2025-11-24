
document.addEventListener('DOMContentLoaded', () => {
    // --- Recipe Generator Logic (Adapted from previous version) ---
    const generateBtn = document.getElementById('generateBtn');
    const mealTypeSelect = document.getElementById('mealType');
    const recipeOutput = document.getElementById('recipeOutput');

    const recipes = {
        // Only adding a few items for brevity and game use, you can expand this!
        'dinner': [
            { 
                name: "Spaghetti Aglio e Olio with Extra Chili", 
                desc: "A sophisticated, budget-friendly dish. Garlic, olive oil, and chili flakes create simple perfection.",
                ingredients: ["200g Spaghetti", "4 cloves Garlic (sliced)", "1/2 cup Olive Oil", "1 tsp Red Chili Flakes", "Salt", "Fresh Parsley (chopped)"],
                emojis: { // Used for the game, mapping ingredients to emojis
                    'Spaghetti': '🍝', 
                    'Garlic': '🧄', 
                    'Olive Oil': '🍾', 
                    'Chili Flakes': '🌶️', 
                    'Salt': '🧂', 
                    'Parsley': '🌿'
                },
                instructions: ["Cook spaghetti al dente.", "In a separate pan, gently sauté garlic and chili flakes in olive oil until garlic is golden.", "Toss the cooked, drained pasta immediately into the oil mixture.", "Add salt to taste and garnish with parsley."]
            }
            // ... Add more recipes here ...
        ],
        'breakfast': [
            { 
                name: "Elegant Scrambled Eggs with Chives", 
                desc: "A simple, yet elegant start. Cook your eggs low and slow for maximum creaminess.",
                ingredients: ["3 large Eggs", "1 tbsp Cream or Milk", "1/2 tsp Butter", "Salt & Pepper", "1 tsp fresh Chives (chopped)"],
                emojis: {'Eggs': '🥚', 'Cream/Milk': '🥛', 'Butter': '🧈', 'Chives': '🌿'},
                instructions: ["Whisk eggs, cream, salt, and pepper thoroughly.", "Melt butter in a non-stick pan over low heat.", "Pour in eggs. Cook slowly, continuously pushing the cooked egg from the edges to the center.", "Remove from heat when slightly runny. Garnish with chives and serve immediately on toasted bread."]
            },
        ],
        // ... include all categories with complete data ...
        'lunch': [{name: "Chicken Caesar Wrap", desc: "...", ingredients: ["..."], emojis: {}, instructions: ["..."]}],
        'trendy': [{name: "Baked Feta Pasta", desc: "...", ingredients: ["..."], emojis: {}, instructions: ["..."]}],
        'fancy': [{name: "Filet Mignon", desc: "...", ingredients: ["..."], emojis: {}, instructions: ["..."]}],

    };

    const arrayToHtmlList = (arr, listType = 'ul') => {
        let html = `<${listType}>`;
        arr.forEach(item => {
            html += `<li>${item}</li>`;
        });
        html += `</${listType}>`;
        return html;
    };

    generateBtn.addEventListener('click', () => {
        const selectedMealType = mealTypeSelect.value;
        const potentialRecipes = recipes[selectedMealType];
        // Simplified selection for demo
        const selectedRecipe = potentialRecipes[Math.floor(Math.random() * potentialRecipes.length)]; 

        if (selectedRecipe) {
            const ingredientsHtml = arrayToHtmlList(selectedRecipe.ingredients, 'ul');
            const instructionsHtml = arrayToHtmlList(selectedRecipe.instructions, 'ol');
            
            recipeOutput.innerHTML = `
                <h4>${selectedRecipe.name} <span class="emoji">👑</span></h4>
                <p><strong>Category:</strong> ${selectedMealType.charAt(0).toUpperCase() + selectedMealType.slice(1)}</p>
                <p>${selectedRecipe.desc}</p>
                <h5>What You Need: (Ingredients)</h5>
                ${ingredientsHtml}
                <h5>How To Make It: (Instructions)</h5>
                ${instructionsHtml}
                <p style="margin-top: 20px; font-style: italic;">Enjoy your curated meal! Time to cook something delicious. 😋</p>
            `;
        } else {
            recipeOutput.innerHTML = `<p class="placeholder-text">Oops! No ideas found for this category yet. Try another one! 😔</p>`;
        }
    });

    // --- Mini Game Logic (The Pantry Challenge) ---
    const startGameBtn = document.getElementById('startGameBtn');
    const pantryOptions = document.getElementById('pantryOptions');
    const targetList = document.getElementById('targetList');
    const gameFeedback = document.getElementById('gameFeedback');
    
    // Game ingredients (using Aglio e Olio recipe)
    const targetRecipe = recipes.dinner[0]; 
    const correctIngredients = targetRecipe.emojis; // Object {Name: Emoji}
    const correctEmojis = Object.values(correctIngredients);

    // Incorrect options to mix in
    const wrongEmojis = ['🥩', '🍄', '🧀', '🧅', '🍋', '🥕', '🍞', '🍚'];

    let selectedCount = 0;
    let requiredCount = correctEmojis.length;

    const generatePantry = () => {
        // Combine correct and wrong, then shuffle
        let allEmojis = [...correctEmojis, ...wrongEmojis];
        allEmojis.sort(() => Math.random() - 0.5); // Shuffle array
        
        pantryOptions.innerHTML = '<h4>Your Pantry: Click the right ones!</h4>';
        
        allEmojis.forEach(emoji => {
            const item = document.createElement('span');
            item.className = 'pantry-item';
            item.textContent = emoji;
            item.dataset.isCorrect = correctEmojis.includes(emoji); // Flag to check correctness
            item.addEventListener('click', handleItemClick);
            pantryOptions.appendChild(item);
        });
    };

    const handleItemClick = (e) => {
        const item = e.target;
        
        if (item.classList.contains('correct') || item.classList.contains('incorrect')) {
            return; // Already clicked
        }

        if (item.dataset.isCorrect === 'true') {
            item.classList.add('correct');
            selectedCount++;
            gameFeedback.innerHTML = `<p style="color: green; font-weight: bold;">Got one! You need ${requiredCount - selectedCount} more. 🎉</p>`;
        } else {
            item.classList.add('incorrect');
            gameFeedback.innerHTML = `<p style="color: red; font-weight: bold;">Oops! That item is not needed for Aglio e Olio. Try again! 😭</p>`;
        }

        if (selectedCount === requiredCount) {
            gameFeedback.innerHTML = `
                <p style="color: ${isGameOver ? 'green' : 'red'}; font-weight: bold; font-size: 1.2rem;">
                    PERFECT! You successfully gathered all ${requiredCount} ingredients. Enjoy your meal! 🥇
                </p>
                <button onclick="resetGame()" class="cta-button" style="margin-top: 10px; padding: 10px 20px;">Play Again?</button>
            `;
            // Disable all remaining options
            document.querySelectorAll('.pantry-item:not(.correct)').forEach(i => i.classList.add('incorrect'));
        }
    };
    
    const resetGame = () => {
        selectedCount = 0;
        targetList.textContent = Object.values(correctIngredients).join(' '); // Show the correct emojis
        gameFeedback.innerHTML = `<p class="placeholder-text" style="text-align: center; padding-top: 0;">Click the items below that match the ingredients above!</p>`;
        startGameBtn.style.display = 'none';
        generatePantry();
    };
    
    // Initial setup
    startGameBtn.addEventListener('click', resetGame);
    
    // Display the target ingredients on load
    targetList.textContent = Object.values(correctIngredients).join(' ');

});