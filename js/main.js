var meals = [
  {
    name: "Egyptian Koshari",
    description: "A beloved Egyptian street food made with rice, lentils, macaroni, and topped with tangy tomato sauce and crispy fried onions. Hearty, satisfying, and full of flavor.",
    image: "https://www.maggiarabia.com/sites/default/files/srh_recipes/24fb7fe4c748e9d1246959766748906d.jpg",
    category: "Egyptian",
    difficulty: "Easy",
    prepTime: "15 min",
    cookTime: "30 min",
    rating: 4.8,
  },
  {
    name: "Egyptian Mahshi",
    description: "Tender vegetables stuffed with a fragrant mixture of rice, herbs, and tomatoes, then slow-cooked in a rich tomato broth. A true Egyptian comfort classic.",
    image: "https://www.khalty.net/cdn/shop/files/2352615_0_600x.jpg?v=1734475448",
    category: "Egyptian",
    difficulty: "Medium",
    prepTime: "30 min",
    cookTime: "45 min",
    rating: 4.9,
  },
  {
    name: "Hawawshi",
    description: "Crispy Egyptian bread stuffed with spiced minced meat, onions, and peppers — baked or fried until golden and crunchy. Cairo's favorite fast food for good reason.",
    image: "https://radifarms.com/wp-content/uploads/2025/01/hauwashi-rte.png",
    category: "Egyptian",
    difficulty: "Easy",
    prepTime: "20 min",
    cookTime: "25 min",
    rating: 4.7,
  },
];

var currentIndex = -1;

function loadRandomMeal() {
  var newIndex;
  do {
    newIndex = Math.floor(Math.random() * meals.length);
  } while (newIndex === currentIndex && meals.length > 1);
  currentIndex = newIndex;

  var meal = meals[currentIndex];

  document.getElementById("mealImage").style.backgroundImage = "url('" + meal.image + "')";
  document.getElementById("mealTitle").textContent       = meal.name;
  document.getElementById("mealDescription").textContent = meal.description;
  document.getElementById("mealRating").textContent      = meal.rating;
  document.getElementById("mealPrep").textContent        = meal.prepTime;
  document.getElementById("mealCook").textContent        = meal.cookTime;
  document.getElementById("mealDifficulty").textContent  = meal.difficulty;
  document.getElementById("mealCategory").textContent    = meal.category;

  var tabEl = document.getElementById("ingredients-tab");
  bootstrap.Tab.getOrCreateInstance(tabEl).show();
}

loadRandomMeal();