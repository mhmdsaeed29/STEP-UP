/* ============================================
   Meal Engine
   Food database + meal plan generator + calorie tracker
   ============================================ */

// Food database: name, calories, protein, carbs, fat per serving
window.FOOD_DB = [
  // ---- PROTEINS (Non-Veg Halal) ----
  { id: 'chicken_breast', name: 'Chicken Breast (grilled)', cal: 165, protein: 31, carbs: 0, fat: 3.6, serving: '100g', category: 'protein', emoji: '🍗', isNonVeg: true },
  { id: 'eggs', name: 'Eggs', cal: 143, protein: 12.6, carbs: 0.7, fat: 9.5, serving: '100g', category: 'protein', emoji: '🥚', isNonVeg: true },
  { id: 'egg_whites', name: 'Egg Whites', cal: 51, protein: 10.8, carbs: 0.7, fat: 0.2, serving: '100g', category: 'protein', emoji: '🥚', isNonVeg: true },
  { id: 'tuna', name: 'Tuna (canned)', cal: 116, protein: 25.5, carbs: 0, fat: 0.8, serving: '100g', category: 'protein', emoji: '🐟', isNonVeg: true },
  { id: 'salmon', name: 'Salmon (baked)', cal: 208, protein: 20, carbs: 0, fat: 13, serving: '100g', category: 'protein', emoji: '🐟', isNonVeg: true },
  { id: 'mutton', name: 'Mutton Curry (lean)', cal: 220, protein: 25, carbs: 5, fat: 10, serving: '100g', category: 'protein', emoji: '🥩', isNonVeg: true },

  // ---- PROTEINS (Veg) ----
  { id: 'tofu', name: 'Tofu (firm)', cal: 144, protein: 17, carbs: 3.5, fat: 8.7, serving: '150g', category: 'protein', emoji: '🧊' },
  { id: 'paneer', name: 'Paneer', cal: 265, protein: 18.3, carbs: 1.2, fat: 20.8, serving: '100g', category: 'protein', emoji: '🧀' },
  { id: 'greek_yogurt', name: 'Greek Yogurt', cal: 100, protein: 17, carbs: 6, fat: 0.7, serving: '170g', category: 'protein', emoji: '🥛' },
  { id: 'lentils', name: 'Dal / Lentils (cooked)', cal: 230, protein: 18, carbs: 40, fat: 0.8, serving: '200g', category: 'protein', emoji: '🫘' },
  { id: 'chickpeas', name: 'Chana / Chickpeas (cooked)', cal: 269, protein: 14.5, carbs: 45, fat: 4.2, serving: '150g', category: 'protein', emoji: '🫘' },
  { id: 'rajma', name: 'Rajma (Kidney Beans cooked)', cal: 127, protein: 8.7, carbs: 22.8, fat: 0.5, serving: '150g', category: 'protein', emoji: '🫘' },
  { id: 'cottage_cheese', name: 'Cottage Cheese', cal: 98, protein: 11, carbs: 3.4, fat: 4.3, serving: '100g', category: 'protein', emoji: '🧀' },

  // ---- CARBS ----
  { id: 'brown_rice', name: 'Brown Rice (cooked)', cal: 216, protein: 5, carbs: 45, fat: 1.8, serving: '200g', category: 'carbs', emoji: '🍚' },
  { id: 'white_rice', name: 'White Rice (cooked)', cal: 206, protein: 4.3, carbs: 45, fat: 0.4, serving: '200g', category: 'carbs', emoji: '🍚' },
  { id: 'oatmeal', name: 'Oatmeal', cal: 154, protein: 5.4, carbs: 27, fat: 2.6, serving: '250g', category: 'carbs', emoji: '🥣' },
  { id: 'sweet_potato', name: 'Sweet Potato', cal: 103, protein: 2.3, carbs: 24, fat: 0.1, serving: '130g', category: 'carbs', emoji: '🍠' },
  { id: 'potato', name: 'Potato (baked)', cal: 161, protein: 4.3, carbs: 37, fat: 0.2, serving: '170g', category: 'carbs', emoji: '🥔' },
  { id: 'whole_wheat_bread', name: 'Whole Wheat Bread', cal: 138, protein: 7.2, carbs: 23, fat: 2.5, serving: '60g', category: 'carbs', emoji: '🍞' },
  { id: 'banana', name: 'Banana', cal: 105, protein: 1.3, carbs: 27, fat: 0.4, serving: '120g', category: 'carbs', emoji: '🍌' },
  { id: 'apple', name: 'Apple', cal: 95, protein: 0.5, carbs: 25, fat: 0.3, serving: '180g', category: 'carbs', emoji: '🍎' },
  { id: 'roti', name: 'Roti (wheat)', cal: 120, protein: 3.5, carbs: 20, fat: 3.5, serving: '40g', category: 'carbs', emoji: '🫓' },

  // ---- FATS ----
  { id: 'avocado', name: 'Avocado', cal: 240, protein: 3, carbs: 12, fat: 22, serving: '150g', category: 'fats', emoji: '🥑' },
  { id: 'almonds', name: 'Almonds', cal: 164, protein: 6, carbs: 6, fat: 14, serving: '30g', category: 'fats', emoji: '🌰' },
  { id: 'peanut_butter', name: 'Peanut Butter', cal: 188, protein: 8, carbs: 6, fat: 16, serving: '30g', category: 'fats', emoji: '🥜' },
  { id: 'walnuts', name: 'Walnuts', cal: 185, protein: 4.3, carbs: 3.9, fat: 18.5, serving: '30g', category: 'fats', emoji: '🌰' },
  { id: 'olive_oil', name: 'Olive Oil', cal: 119, protein: 0, carbs: 0, fat: 14, serving: '15g', category: 'fats', emoji: '🫒' },
  { id: 'chia_seeds', name: 'Chia Seeds', cal: 138, protein: 4.7, carbs: 12, fat: 8.7, serving: '30g', category: 'fats', emoji: '🌱' },
  { id: 'flax_seeds', name: 'Flax Seeds', cal: 110, protein: 4, carbs: 6, fat: 8.5, serving: '20g', category: 'fats', emoji: '🌱' },

  // ---- VEGETABLES & AROMATICS ----
  { id: 'broccoli', name: 'Broccoli', cal: 55, protein: 3.7, carbs: 11, fat: 0.6, serving: '150g', category: 'veggies', emoji: '🥦' },
  { id: 'spinach', name: 'Spinach (cooked)', cal: 41, protein: 5.3, carbs: 6.8, fat: 0.5, serving: '180g', category: 'veggies', emoji: '🥬' },
  { id: 'mixed_salad', name: 'Mixed Salad', cal: 20, protein: 1.5, carbs: 3.5, fat: 0.2, serving: '100g', category: 'veggies', emoji: '🥗' },
  { id: 'carrots', name: 'Carrots', cal: 52, protein: 1.2, carbs: 12, fat: 0.3, serving: '120g', category: 'veggies', emoji: '🥕' },
  { id: 'tomato', name: 'Tomato', cal: 22, protein: 1.1, carbs: 4.8, fat: 0.2, serving: '120g', category: 'veggies', emoji: '🍅' },
  { id: 'cucumber', name: 'Cucumber', cal: 16, protein: 0.7, carbs: 3.6, fat: 0.1, serving: '100g', category: 'veggies', emoji: '🥒' },
  { id: 'onion', name: 'Onion (chopped)', cal: 40, protein: 1.1, carbs: 9.3, fat: 0.1, serving: '50g', category: 'veggies', emoji: '🧅' },
  { id: 'garlic', name: 'Garlic (minced)', cal: 4, protein: 0.2, carbs: 1, fat: 0, serving: '5g', category: 'veggies', emoji: '🧄' },
  { id: 'ginger', name: 'Ginger (grated)', cal: 4, protein: 0.1, carbs: 1, fat: 0, serving: '5g', category: 'veggies', emoji: '🫚' },
  { id: 'spices', name: 'Mixed Indian Spices', cal: 10, protein: 0.3, carbs: 2, fat: 0.4, serving: '5g', category: 'veggies', emoji: '🧂' },
  { id: 'ghee', name: 'Ghee (Clarified Butter)', cal: 112, protein: 0, carbs: 0, fat: 13, serving: '10g', category: 'fats', emoji: '🧈' },

  // ---- DAIRY / DRINKS ----
  { id: 'milk', name: 'Whole Milk', cal: 149, protein: 8, carbs: 12, fat: 8, serving: '250g', category: 'dairy', emoji: '🥛' },
  { id: 'skim_milk', name: 'Skim Milk', cal: 83, protein: 8.3, carbs: 12, fat: 0.2, serving: '250g', category: 'dairy', emoji: '🥛' },
  { id: 'cheese_slice', name: 'Cheese', cal: 113, protein: 7, carbs: 0.4, fat: 9.3, serving: '30g', category: 'dairy', emoji: '🧀' },

  // ---- SNACKS ----
  { id: 'dark_chocolate', name: 'Dark Chocolate (70%)', cal: 170, protein: 2.2, carbs: 13, fat: 12, serving: '30g', category: 'snacks', emoji: '🍫' },
  { id: 'trail_mix', name: 'Trail Mix', cal: 175, protein: 5, carbs: 16, fat: 11, serving: '40g', category: 'snacks', emoji: '🥜' },
  { id: 'fruit_smoothie', name: 'Fruit Smoothie', cal: 210, protein: 3, carbs: 45, fat: 2, serving: '350g', category: 'snacks', emoji: '🍹' },
  { id: 'hummus', name: 'Hummus', cal: 70, protein: 2, carbs: 6, fat: 4, serving: '30g', category: 'snacks', emoji: '🫕' },
  { id: 'mixed_berries', name: 'Mixed Berries', cal: 70, protein: 1, carbs: 17, fat: 0.5, serving: '150g', category: 'snacks', emoji: '🫐' },

  // ---- COMMON MEALS (Non-Veg) ----
  { id: 'chicken_sandwich', name: 'Chicken Sandwich', cal: 380, protein: 28, carbs: 35, fat: 12, serving: '200g', category: 'meals', emoji: '🥪', isNonVeg: true },
  { id: 'omelette', name: 'Omelette', cal: 280, protein: 21, carbs: 3, fat: 20, serving: '150g', category: 'meals', emoji: '🍳', isNonVeg: true },

  // ---- COMMON MEALS (Veg) ----
  { id: 'dal_rice', name: 'Dal + Rice', cal: 350, protein: 12, carbs: 60, fat: 5, serving: '400g', category: 'meals', emoji: '🍛' },
  { id: 'sandwich', name: 'Sandwich (veggie)', cal: 280, protein: 10, carbs: 35, fat: 10, serving: '150g', category: 'meals', emoji: '🥪' },
  { id: 'salad_bowl', name: 'Salad Bowl (w/ Paneer/Tofu)', cal: 320, protein: 25, carbs: 20, fat: 15, serving: '300g', category: 'meals', emoji: '🥗' },
  { id: 'stir_fry', name: 'Veg Stir Fry', cal: 310, protein: 22, carbs: 25, fat: 14, serving: '350g', category: 'meals', emoji: '🥘' },
  { id: 'idli', name: 'Idli', cal: 195, protein: 5.5, carbs: 40, fat: 0.5, serving: '150g', category: 'meals', emoji: '🫓' },
  { id: 'dosa', name: 'Dosa', cal: 168, protein: 4, carbs: 28, fat: 4, serving: '100g', category: 'meals', emoji: '🫓' },
  { id: 'upma', name: 'Upma', cal: 215, protein: 5, carbs: 30, fat: 8, serving: '200g', category: 'meals', emoji: '🥣' },
  { id: 'paratha', name: 'Paratha (stuffed)', cal: 260, protein: 6, carbs: 34, fat: 11, serving: '150g', category: 'meals', emoji: '🫓' },
  { id: 'poha', name: 'Poha', cal: 180, protein: 3.5, carbs: 32, fat: 5, serving: '200g', category: 'meals', emoji: '🍚' }
];

// Meal plan templates
const MEAL_PLANS = {
  deficit: {
    name: 'Fat Loss',
    calorieModifier: -500,
    macroSplit: { protein: 0.35, carbs: 0.35, fat: 0.30 },
    meals: {
      breakfast: [
        { name: 'Oatmeal Bowl', items: ['oatmeal', 'banana', 'chia_seeds'], emoji: '🥣' },
        { name: 'Egg White Omelette + Toast', items: ['egg_whites', 'spinach', 'whole_wheat_bread'], emoji: '🍳' },
        { name: 'Greek Yogurt Parfait', items: ['greek_yogurt', 'mixed_berries', 'almonds'], emoji: '🥛' },
        { name: 'Idli with Chutney', items: ['idli', 'mixed_salad'], emoji: '🫓', cuisine: 'indian', recipeSteps: ['Steam the idli batter for 10 minutes.', 'Serve hot with a side of mixed salad and fresh coconut chutney.'] },
        { name: 'Poha with Peanuts', items: ['poha', 'cucumber'], emoji: '🍚' }
      ],
      lunch: [
        { name: 'Grilled Chicken Salad', items: ['chicken_breast', 'mixed_salad', 'olive_oil', 'tomato'], emoji: '🥗' },
        { name: 'Dal + Brown Rice + Salad', items: ['lentils', 'brown_rice', 'mixed_salad', 'ghee', 'onion', 'garlic', 'spices'], emoji: '🍛', cuisine: 'indian', recipeSteps: ['Boil lentils with turmeric and salt.', 'Prepare a tempering (tadka) with cumin, garlic, onions, and ghee.', 'Serve the cooked dal over warm brown rice with a side salad.'] },
        { name: 'Stir Fry with Tofu', items: ['tofu', 'broccoli', 'brown_rice', 'garlic'], emoji: '🥘', cuisine: 'asian', recipeSteps: ['Dice the tofu and pan-fry until golden.', 'Add broccoli and stir-fry with soy sauce and garlic.', 'Serve hot over a bed of brown rice.'] },
        { name: 'Chicken + Sweet Potato', items: ['chicken_breast', 'sweet_potato', 'broccoli'], emoji: '🍗' },
        { name: 'Rajma + Rice', items: ['rajma', 'white_rice', 'mixed_salad', 'onion', 'spices'], emoji: '🍛', cuisine: 'indian', recipeSteps: ['Soak and boil rajma until tender.', 'Cook with a base of onions, tomatoes, and spices.', 'Serve over freshly steamed white rice.'] }
      ],
      dinner: [
        { name: 'Grilled Fish + Veggies', items: ['salmon', 'broccoli', 'mixed_salad'], emoji: '🐟' },
        { name: 'Dal + Roti', items: ['lentils', 'roti', 'spinach', 'ghee', 'garlic'], emoji: '🍛' },
        { name: 'Egg Curry + Rice', items: ['eggs', 'brown_rice', 'spinach', 'onion', 'tomato', 'ginger', 'garlic', 'spices', 'olive_oil'], emoji: '🍛', cuisine: 'indian', isNonVeg: true, recipeSteps: ['Boil the eggs for 10-12 mins, peel, and lightly pan-fry.', 'Sauté finely chopped onions, garlic, and ginger until golden brown.', 'Add diced tomatoes, turmeric, coriander powder, and garam masala. Cook until oil separates.', 'Add water to form a rich gravy, then simmer the eggs in it for 5 mins.', 'Serve hot over steamed brown rice.'] },
        { name: 'Paneer Stir Fry', items: ['paneer', 'carrots', 'roti', 'onion', 'spices'], emoji: '🥘' },
        { name: 'Tofu + Quinoa Bowl', items: ['tofu', 'mixed_salad', 'carrots'], emoji: '🥗' }
      ],
      snacks: [
        { name: 'Almonds + Apple', items: ['almonds', 'apple'], emoji: '🍎' },
        { name: 'Greek Yogurt + Berries', items: ['greek_yogurt', 'mixed_berries'], emoji: '🥛' },
        { name: 'Hummus + Carrots', items: ['hummus', 'carrots'], emoji: '🥕' },
        { name: 'Fruit Smoothie', items: ['fruit_smoothie'], emoji: '🍹' }
      ]
    }
  },
  maintenance: {
    name: 'Maintenance',
    calorieModifier: 0,
    macroSplit: { protein: 0.30, carbs: 0.40, fat: 0.30 },
    meals: {
      breakfast: [
        { name: 'Eggs + Toast + Fruit', items: ['eggs', 'whole_wheat_bread', 'banana'], emoji: '🍳' },
        { name: 'Oatmeal with Nuts', items: ['oatmeal', 'almonds', 'banana', 'milk'], emoji: '🥣' },
        { name: 'Paratha + Curd', items: ['paratha', 'greek_yogurt', 'ghee'], emoji: '🫓' },
        { name: 'Dosa + Chutney', items: ['dosa', 'tomato', 'milk'], emoji: '🫓' }
      ],
      lunch: [
        { name: 'Chicken Rice Bowl', items: ['chicken_breast', 'brown_rice', 'broccoli', 'olive_oil'], emoji: '🍛' },
        { name: 'Rajma Rice + Salad', items: ['rajma', 'white_rice', 'mixed_salad', 'cucumber', 'onion', 'spices'], emoji: '🍛', cuisine: 'indian', recipeSteps: ['Cook the rajma in a spiced onion-tomato gravy.', 'Serve with a separate portion of white rice and fresh cucumber salad.'] },
        { name: 'Paneer + Roti + Dal', items: ['paneer', 'roti', 'lentils', 'ghee', 'garlic'], emoji: '🍛' },
        { name: 'Fish Curry', items: ['salmon', 'white_rice', 'mixed_salad', 'onion', 'tomato', 'garlic', 'ginger', 'spices'], emoji: '🐟', cuisine: 'indian', isNonVeg: true, recipeSteps: ['Marinate fish pieces in turmeric and lemon juice for 15 mins.', 'Heat oil and temper mustard seeds and curry leaves.', 'Sauté onions and garlic, then add tomato puree and fish masala.', 'Gently simmer the fish in the gravy for 10 mins until flaky.', 'Serve alongside a fresh side salad and steamed rice.'] }
      ],
      dinner: [
        { name: 'Chicken Biryani', items: ['chicken_breast', 'white_rice', 'mixed_salad', 'onion', 'ginger', 'garlic', 'spices', 'ghee'], emoji: '🍛', cuisine: 'indian', isNonVeg: true, recipeSteps: ['Marinate chicken pieces in yogurt, ginger-garlic paste, and biryani masala for 1 hour.', 'Parboil basmati rice with whole spices (cloves, cardamom).', 'Layer the marinated chicken and parboiled rice in a heavy-bottomed pot.', 'Top with fried onions and mint leaves, then seal and cook on low heat (dum) for 25 mins.', 'Serve hot with a side of mixed salad or raita.'] },
        { name: 'Dal + Rice + Roti', items: ['lentils', 'white_rice', 'roti'], emoji: '🍛' },
        { name: 'Salmon + Sweet Potato', items: ['salmon', 'sweet_potato', 'spinach'], emoji: '🐟' },
        { name: 'Stir Fry + Rice', items: ['stir_fry', 'brown_rice'], emoji: '🥘' }
      ],
      snacks: [
        { name: 'Trail Mix + Banana', items: ['trail_mix', 'banana'], emoji: '🥜' },
        { name: 'PB Toast', items: ['whole_wheat_bread', 'peanut_butter'], emoji: '🍞' },
        { name: 'Cottage Cheese + Fruit', items: ['cottage_cheese', 'apple'], emoji: '🧀' }
      ]
    }
  },
  surplus: {
    name: 'Muscle Building',
    calorieModifier: 400,
    macroSplit: { protein: 0.30, carbs: 0.45, fat: 0.25 },
    meals: {
      breakfast: [
        { name: 'Power Breakfast', items: ['eggs', 'oatmeal', 'banana', 'peanut_butter', 'milk'], emoji: '🍳' },
        { name: 'Paneer Paratha + Milk', items: ['paratha', 'paneer', 'milk'], emoji: '🫓' },
        { name: 'Egg Bhurji + Toast', items: ['eggs', 'whole_wheat_bread', 'milk'], emoji: '🍳' },
        { name: 'Smoothie + Toast', items: ['fruit_smoothie', 'peanut_butter', 'whole_wheat_bread'], emoji: '🍹' }
      ],
      lunch: [
        { name: 'Chicken Rice Plate', items: ['chicken_breast', 'brown_rice', 'lentils', 'mixed_salad'], emoji: '🍛' },
        { name: 'Double Roti + Paneer + Dal', items: ['roti', 'roti', 'paneer', 'lentils'], emoji: '🍛' },
        { name: 'Biryani + Eggs', items: ['biryani', 'eggs', 'mixed_salad'], emoji: '🍛' },
        { name: 'Fish + Potato + Salad', items: ['salmon', 'potato', 'mixed_salad', 'olive_oil'], emoji: '🐟' }
      ],
      dinner: [
        { name: 'Chicken + Roti + Dal', items: ['chicken_breast', 'roti', 'lentils', 'spinach'], emoji: '🍛' },
        { name: 'Rajma + Rice + Curd', items: ['rajma', 'white_rice', 'greek_yogurt', 'mixed_salad', 'onion', 'spices'], emoji: '🍛' },
        { name: 'Salmon + Rice + Veggies', items: ['salmon', 'brown_rice', 'broccoli', 'avocado'], emoji: '🐟' },
        { name: 'Paneer Tikka + Roti', items: ['paneer', 'roti', 'tomato'], emoji: '🥘' }
      ],
      snacks: [
        { name: 'Nuts + Dark Chocolate', items: ['almonds', 'dark_chocolate'], emoji: '🍫' },
        { name: 'PB + Bread + Milk', items: ['peanut_butter', 'whole_wheat_bread', 'milk'], emoji: '🍞' },
        { name: 'Trail Mix + Apple', items: ['trail_mix', 'apple'], emoji: '🥜' },
        { name: 'Cottage Cheese + Flax', items: ['cottage_cheese', 'flax_seeds', 'mixed_berries'], emoji: '🧀' }
      ]
    }
  }
};

class MealEngine {
  constructor() {
    this.profile = null;
    this.tdee = 0;
    this.targetCalories = 0;
    this.macroTargets = {};
    this.currentPlan = null;
    this.calorieLog = []; // Daily log of eaten foods
  }

  setProfile(profile) {
    this.profile = profile;
    this.calculateTDEE();
    this.calculateTargets();
  }

  // Calculate TDEE using Mifflin-St Jeor equation
  calculateTDEE() {
    if (!this.profile) return;
    const { age, weight, heightFeet, heightInches, gender } = this.profile;

    // Convert height from ft/in to cm
    const totalInches = (parseInt(heightFeet) || 5) * 12 + (parseInt(heightInches) || 7);
    const heightCm = totalInches * 2.54;
    const weightKg = parseFloat(weight) || 70;
    const ageYears = parseInt(age) || 25;

    // BMR (Mifflin-St Jeor)
    let bmr;
    if (gender === 'female') {
      bmr = 10 * weightKg + 6.25 * heightCm - 5 * ageYears - 161;
    } else {
      bmr = 10 * weightKg + 6.25 * heightCm - 5 * ageYears + 5;
    }

    // Activity multiplier
    const activityMultipliers = {
      'sedentary': 1.2,
      'lightly': 1.375,
      'moderately': 1.55,
      'very': 1.725
    };

    const multiplier = activityMultipliers[this.profile.activity] || 1.375;
    this.tdee = Math.round(bmr * multiplier);
  }

  // Calculate calorie target and macros based on goal
  calculateTargets() {
    if (!this.profile) return;

    // Determine calorie plan type based on current vs goal body
    let planType = 'maintenance';
    const current = this.profile.currentBody;
    const goal = this.profile.goalBody;

    if (goal === 'lean' || goal === 'shredded') {
      if (current === 'overweight' || current === 'average') {
        planType = 'deficit';
      } else {
        planType = 'maintenance';
      }
    } else if (goal === 'muscular') {
      if (current === 'overweight') {
        planType = 'maintenance'; // recomp
      } else {
        planType = 'surplus';
      }
    } else if (goal === 'athletic') {
      if (current === 'overweight') {
        planType = 'deficit';
      } else if (current === 'slim') {
        planType = 'surplus';
      } else {
        planType = 'maintenance';
      }
    }

    // Adjust for smoking/drinking (slightly reduce calories for health)
    let healthMod = 0;
    if (this.profile.drinks === 'frequently') healthMod -= 100;
    if (this.profile.smokes === 'regularly') healthMod -= 50;

    const plan = MEAL_PLANS[planType];
    const userModifier = this.profile.calorieModifier !== undefined ? this.profile.calorieModifier : plan.calorieModifier;
    this.targetCalories = this.tdee + userModifier + healthMod;
    this.targetCalories = Math.max(1200, this.targetCalories); // Minimum safe calories

    this.macroTargets = {
      protein: Math.round((this.targetCalories * plan.macroSplit.protein) / 4), // grams
      carbs: Math.round((this.targetCalories * plan.macroSplit.carbs) / 4),
      fat: Math.round((this.targetCalories * plan.macroSplit.fat) / 9)
    };

    this.planType = planType;

    // Timeline calculation
    if (this.profile.targetWeight && this.profile.weight) {
      const diff = Math.abs(parseFloat(this.profile.targetWeight) - parseFloat(this.profile.weight));
      // 1 kg = 7700 calories
      const totalCalorieDiff = diff * 7700;
      const dailyChange = Math.abs(userModifier + healthMod);
      if (dailyChange > 0 && diff > 0) {
        this.estimatedDays = Math.round(totalCalorieDiff / dailyChange);
      } else {
        this.estimatedDays = 0;
      }
    } else {
      this.estimatedDays = 0;
    }
  }

  // Generate a daily meal plan
  generateMealPlan() {
    const plan = MEAL_PLANS[this.planType || 'maintenance'];
    if (!plan) return null;

    const isVeg = this.profile.diet === 'veg';

    // Pick random meals for each category
    const getRandomMeal = (mealList) => {
      // Filter based on dietary preference and cuisine
      const filteredMeals = mealList.filter(meal => {
        // Check veg/non-veg
        if (isVeg) {
          const hasMeat = meal.items.some(itemId => {
            const food = window.FOOD_DB.find(f => f.id === itemId);
            return food && food.isNonVeg;
          });
          if (hasMeat) return false;
        }
        
        // Check cuisine
        if (meal.cuisine && this.profile.cuisine && meal.cuisine !== 'global') {
          if (meal.cuisine !== this.profile.cuisine) return false;
        }
        
        return true;
      });

      // Fallback if filtering removes all options
      const availableMeals = filteredMeals.length > 0 ? filteredMeals : mealList;

      const index = Math.floor(Math.random() * availableMeals.length);
      const meal = availableMeals[index];

      // Calculate total nutrition from items
      let totalCal = 0, totalProtein = 0, totalCarbs = 0, totalFat = 0;
      const itemDetails = [];
      meal.items.forEach(itemId => {
        const food = window.FOOD_DB.find(f => f.id === itemId);
        if (food) {
          totalCal += food.cal;
          totalProtein += food.protein;
          totalCarbs += food.carbs;
          totalFat += food.fat;
          
          let amt = parseFloat(food.serving);
          if (isNaN(amt)) amt = 1;
          const unit = food.serving.replace(/[0-9.]/g, '').trim() || 'serving';

          itemDetails.push({
            ...food,
            recipeAmount: amt,
            recipeUnit: unit
          });
        }
      });

      return {
        ...meal,
        itemDetails,
        totalCal: Math.round(totalCal),
        totalProtein: Math.round(totalProtein),
        totalCarbs: Math.round(totalCarbs),
        totalFat: Math.round(totalFat)
      };
    };

    this.currentPlan = {
      planType: this.planType,
      targetCalories: this.targetCalories,
      macroTargets: this.macroTargets,
      breakfast: getRandomMeal(plan.meals.breakfast),
      lunch: getRandomMeal(plan.meals.lunch),
      dinner: getRandomMeal(plan.meals.dinner),
      snacks: getRandomMeal(plan.meals.snacks)
    };

    return this.currentPlan;
  }

  // Calorie Tracker Methods

  // Load calorie log from storage
  loadLog() {
    try {
      const saved = localStorage.getItem('stepup_calorie_log');
      if (saved) {
        this.calorieLog = JSON.parse(saved);
      }
    } catch (e) {
      this.calorieLog = [];
    }
  }

  // Save calorie log to storage
  saveLog() {
    localStorage.setItem('stepup_calorie_log', JSON.stringify(this.calorieLog));
  }

  // Add a food entry to today's log
  addEntry(foodId, mealType = 'snacks', customFood = null, amount = 1) {
    const today = new Date().toISOString().split('T')[0];
    let entry;

    if (customFood) {
      // Not used anymore but kept for safety
      entry = {
        id: 'custom_' + Date.now(),
        name: customFood.name,
        cal: Math.round((parseInt(customFood.cal) || 0) * amount),
        protein: Math.round((parseInt(customFood.protein) || 0) * amount),
        carbs: Math.round((parseInt(customFood.carbs) || 0) * amount),
        fat: Math.round((parseInt(customFood.fat) || 0) * amount),
        mealType,
        date: today,
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        emoji: '🍽️'
      };
    } else {
      const food = window.FOOD_DB.find(f => f.id === foodId);
      if (!food) return null;
      entry = {
        ...food,
        cal: Math.round(food.cal * amount),
        protein: Math.round(food.protein * amount * 10) / 10,
        carbs: Math.round(food.carbs * amount * 10) / 10,
        fat: Math.round(food.fat * amount * 10) / 10,
        name: `${amount}x ${food.name}`,
        mealType,
        date: today,
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      };
    }

    this.calorieLog.push(entry);
    this.saveLog();
    return entry;
  }

  // Remove an entry from the log
  removeEntry(index) {
    const today = new Date().toISOString().split('T')[0];
    const todayEntries = this.calorieLog.filter(e => e.date === today);
    if (index >= 0 && index < todayEntries.length) {
      const entryToRemove = todayEntries[index];
      const globalIndex = this.calorieLog.indexOf(entryToRemove);
      if (globalIndex !== -1) {
        this.calorieLog.splice(globalIndex, 1);
        this.saveLog();
        return true;
      }
    }
    return false;
  }

  // Get today's log
  getTodayLog() {
    const today = new Date().toISOString().split('T')[0];
    return this.calorieLog.filter(e => e.date === today);
  }

  // Get today's totals
  getTodayTotals() {
    const entries = this.getTodayLog();
    return {
      calories: entries.reduce((sum, e) => sum + (e.cal || 0), 0),
      protein: entries.reduce((sum, e) => sum + (e.protein || 0), 0),
      carbs: entries.reduce((sum, e) => sum + (e.carbs || 0), 0),
      fat: entries.reduce((sum, e) => sum + (e.fat || 0), 0),
      count: entries.length
    };
  }

  // Get weekly history (last 7 days)
  getWeeklyHistory() {
    const history = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const dayEntries = this.calorieLog.filter(e => e.date === dateStr);
      const totalCal = dayEntries.reduce((sum, e) => sum + (e.cal || 0), 0);
      history.push({
        date: dateStr,
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        calories: totalCal,
        isToday: i === 0
      });
    }
    return history;
  }

  // Search food database
  searchFood(query) {
    if (!query || query.length < 2) return [];
    const q = query.toLowerCase();
    
    // Filter out non-veg if user is veg
    const isVeg = this.profile?.diet === 'veg';
    
    return window.FOOD_DB.filter(f => {
      if (isVeg && f.isNonVeg) return false;
      return f.name.toLowerCase().includes(q);
    }).slice(0, 10);
  }

  // Get BMI
  getBMI() {
    if (!this.profile) return 0;
    const totalInches = (parseInt(this.profile.heightFeet) || 5) * 12 + (parseInt(this.profile.heightInches) || 7);
    const heightM = totalInches * 0.0254;
    const weightKg = parseFloat(this.profile.weight) || 70;
    return (weightKg / (heightM * heightM)).toFixed(1);
  }

  // Get BMI category
  getBMICategory() {
    const bmi = parseFloat(this.getBMI());
    if (bmi < 18.5) return 'Underweight';
    if (bmi < 25) return 'Normal';
    if (bmi < 30) return 'Overweight';
    return 'Obese';
  }
}
