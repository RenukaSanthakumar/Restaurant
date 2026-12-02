let currentCategory = "all";

/* ===== THEME ===== */
function toggleTheme() {
    document.body.classList.toggle("dark");
    localStorage.setItem("theme",
        document.body.classList.contains("dark") ? "dark" : "light"
    );
    updateThemeIcon();
}

function updateThemeIcon() {
    const icon = document.getElementById("themeIcon");
    if (!icon) return;
    icon.style.color =
        document.body.classList.contains("dark") ? "white" : "black";
}

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

window.onload = function() {
    updateThemeIcon();
    displayHotelRating();
    updateHotelStars();
    renderMenu();
};

/* ===== SIDEBAR ===== */
function toggleSidebar() {
    document.getElementById("sidebar").classList.toggle("active");
}

/* ===== HOTEL RATING ===== */
function rateHotel(stars) {
    localStorage.setItem("hotelRating", stars);
    updateHotelStars(stars);
    displayHotelRating();
}

function displayHotelRating() {
    let rating = localStorage.getItem("hotelRating");
    const display = document.getElementById("hotelRatingDisplay");
    if (!display) return;

    if (!rating) {
        display.textContent = "0.0";
        updateHotelStars(0);
        return;
    }

    let numericRating = parseFloat(rating);
    display.textContent = numericRating.toFixed(1);
    updateHotelStars(numericRating);
}

function updateHotelStars(rating) {
    const stars = document.querySelectorAll(".header .stars span");
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.add("active");
        } else {
            star.classList.remove("active");
        }
    });
}

/* ===== MENU ITEMS ===== */
const menuItemsRaw = [
    // Veg
    { name: "Paneer Butter Masala", price: 180, category: "veg", image: "paneer.jpg" },
    { name: "Veg Biryani", price: 170, category: "veg", image: "veg-biryani.jpeg" },
    { name: "Palak Paneer", price: 160, category: "veg", image: "palak-paneer.jpg" },
    { name: "Chole Masala", price: 150, category: "veg", image: "chole.jpg" },
    { name: "Dal Tadka", price: 130, category: "veg", image: "dal-tadka.jpg" },
    { name: "Butter Naan", price: 40, category: "veg", image: "naan.jpg" },
    { name: "Tandoori Roti", price: 25, category: "veg", image: "roti.jpg" },
    { name: "Veg Fried Rice", price: 150, category: "veg", image: "veg-fried-rice.jpg" },
    { name: "Mushroom Masala", price: 165, category: "veg", image: "mushroom-curry.jpg" },
    { name: "Gobi Manchurian", price: 140, category: "veg", image: "gobi-manchurian.jpg" },
    { name: "Veg Noodles", price: 130, category: "veg", image: "veg-noodles.jpg" },
    { name: "Malai Kofta", price: 175, category: "veg", image: "malai-kofta.jpg" },
    { name: "Special Veg Thali", price: 220, category: "veg", image: "veg-thali.jpg" },
    { name: "Rajma Masala", price: 145, category: "veg", image: "rajma.jpg" },
    { name: "Aloo Paratha", price: 90, category: "veg", image: "aloo-paratha.jpg" },
    // Non-Veg
    { name: "Chicken Biryani", price: 220, category: "nonveg", image: "chicken-biryani.webp" },
    { name: "Mutton Biryani", price: 280, category: "nonveg", image: "mutton-biryani.jpg" },
    { name: "Butter Chicken", price: 240, category: "nonveg", image: "butter-chicken.jpg" },
    { name: "Chicken Tikka", price: 210, category: "nonveg", image: "chicken-tikka.jpg" },
    { name: "Fish Fry", price: 230, category: "nonveg", image: "fish-fry.jpg" },
    { name: "Prawn Curry", price: 260, category: "nonveg", image: "prawn-curry.jpg" },
    { name: "Chicken Fried Rice", price: 190, category: "nonveg", image: "chicken-fried-rice.jpg" },
    { name: "Egg Curry", price: 140, category: "nonveg", image: "egg-curry.jpg" },
    { name: "Chicken Noodles", price: 180, category: "nonveg", image: "chicken-noodles.jpg" },
    { name: "Grilled Chicken", price: 250, category: "nonveg", image: "grilled-chicken.jpg" },
    { name: "Tandoori Chicken", price: 260, category: "nonveg", image: "tandoori-chicken.jpg" },
    { name: "Chicken Curry", price: 210, category: "nonveg", image: "chicken-curry.jpg" },
    { name: "Mutton Curry", price: 270, category: "nonveg", image: "mutton-curry.jpg" },
    { name: "Fish Curry", price: 240, category: "nonveg", image: "fish-curry.jpg" },
    { name: "Chicken 65", price: 200, category: "nonveg", image: "chicken-65.jpg" },
    // Dessert
    { name: "Chocolate Brownie", price: 120, category: "dessert", image: "brownie.webp" },
    { name: "Vanilla Ice Cream", price: 90, category: "dessert", image: "ice-cream.jpg" },
    { name: "Gulab Jamun", price: 80, category: "dessert", image: "gulab-jamun.jpg" },
    { name: "Rasmalai", price: 95, category: "dessert", image: "rasmalai.jpg" },
    { name: "Cheesecake", price: 150, category: "dessert", image: "cheesecake.jpg" },
    { name: "Cupcake", price: 70, category: "dessert", image: "cupcake.jpg" },
    { name: "Chocolate Donut", price: 60, category: "dessert", image: "donut.jpg" },
    { name: "Belgian Waffle", price: 140, category: "dessert", image: "waffle.jpg" },
    { name: "Strawberry Milkshake", price: 110, category: "dessert", image: "milkshake.jpg" },
    { name: "Caramel Pudding", price: 100, category: "dessert", image: "pudding.jpg" },
    { name: "Motichoor Laddu", price: 85, category: "dessert", image: "laddu.jpg" },
    { name: "Kaju Katli", price: 160, category: "dessert", image: "kaju-katli.jpg" },
    { name: "Gajar Halwa", price: 120, category: "dessert", image: "halwa.jpg" },
    { name: "Macarons", price: 180, category: "dessert", image: "macaron.jpg" },
    { name: "Tiramisu", price: 200, category: "dessert", image: "tiramisu.jpg" },
    { name: "Pancakes", price: 130, category: "dessert", image: "pancakes.jpg" },
    { name: "Fruit Salad", price: 90, category: "dessert", image: "fruit-salad.jpg" },
    { name: "Chocolate Mousse", price: 140, category: "dessert", image: "mousse.jpg" },
    { name: "Baklava", price: 210, category: "dessert", image: "baklava.jpg" },
    { name: "Nutella Crepe", price: 150, category: "dessert", image: "crepe.jpg" }
];

const menuItems = menuItemsRaw.map((item,index)=>({
    ...item,
    id:index+1
}));

function renderMenu(category = "all") {
    const container = document.getElementById("menu");
    if (!container) return;

    const ratings = JSON.parse(localStorage.getItem("itemRatings")) || {};
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    let filtered = category === "all" ? menuItems : menuItems.filter(item => item.category === category);

    container.innerHTML = filtered.map(item => {
        const avg = ratings[item.id] || 0;
        const isFav = favorites.some(f => f.id === item.id);

        return `
        <div class="menu-item">
            <img src="images/${item.image}" class="menu-img" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>₹${item.price}</p>
            <p>Rating: ${avg === 0 ? "No rating" : avg.toFixed(1)}</p>
            <div class="stars">
                ${[1,2,3,4,5].map(star => `
                    <span class="${star <= avg ? 'active' : ''}"
                    onclick="rateItem(${item.id}, ${star})">★</span>
                `).join("")}
           </div>
           <div class="favorite-btn"
                onclick="toggleFavorite(${item.id}, '${item.name}')">
                ${isFav ? "❤️ Remove Favorite" : "🤍 Add to Favorites"}
            </div>
        </div>`;

    }).join("");

    updateFilterButtons(); // Highlight selected category button
}

function rateItem(id, value){
    let ratings = JSON.parse(localStorage.getItem("itemRatings")) || {};
    ratings[id] = value;
    localStorage.setItem("itemRatings", JSON.stringify(ratings));
    renderMenu(currentCategory);
}

function toggleFavorite(id,name){
    let favs = JSON.parse(localStorage.getItem("favorites"))||[];
    const index = favs.findIndex(f=>f.id===id);
    if(index>-1) favs.splice(index,1);
    else favs.push({id,name});
    localStorage.setItem("favorites",JSON.stringify(favs));
    renderMenu(currentCategory);
}

function filterMenu(category){
    currentCategory=category;
    renderMenu(category);
}

function updateFilterButtons(){
    document.querySelectorAll(".filter-buttons button").forEach(btn=>{
        btn.classList.remove("active");
        if(btn.dataset.category === currentCategory){
            btn.classList.add("active");
        }
    });
}

document.addEventListener("DOMContentLoaded", function() {
    displayHotelRating();
    renderMenu();
});
