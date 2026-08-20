// ==========================================
// PRODUCT DATABASE
// ==========================================

const products = [

    // ======================================
    // GARDENING
    // ======================================

    {
        name: "Super Plant Growing Kit That Grows Plants Probably",
        category: "gardening",
        emoji: "🌱",
        price: 19.99,
        rating: 5,
        delivery: "FREE delivery tomorrow"
    },

    {
        name: "Inside The Door Pot Plant",
        category: "gardening",
        emoji: "🪴",
        price: 14.99,
        rating: 4,
        delivery: "FREE delivery"
    },

    {
        name: "Sunflower Seed Collection Of Tiny Future Sunflowers",
        category: "gardening",
        emoji: "🌻",
        price: 6.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Herbs But You Have To Grow Them Yourself Kit",
        category: "gardening",
        emoji: "🌿",
        price: 24.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Plant Water Bucket Thing",
        category: "gardening",
        emoji: "🪣",
        price: 18.99,
        rating: 4,
        delivery: "FREE delivery"
    },

    {
        name: "Plant Haircut Scissors",
        category: "gardening",
        emoji: "✂️",
        price: 12.49,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Hands But For Gardening",
        category: "gardening",
        emoji: "🧤",
        price: 9.99,
        rating: 4,
        delivery: "FREE delivery"
    },

    {
        name: "Tree But It Fits In Your House",
        category: "gardening",
        emoji: "🌳",
        price: 29.99,
        rating: 5,
        delivery: "FREE delivery tomorrow"
    },

    {
        name: "Plant Hydration Machine 3000",
        category: "gardening",
        emoji: "💧",
        price: 21.99,
        rating: 4,
        delivery: "FREE delivery"
    },

    {
        name: "Wooden Dirt Holder",
        category: "gardening",
        emoji: "🪵",
        price: 34.99,
        rating: 5,
        delivery: "FREE delivery"
    },


    // ======================================
    // CLOTHES
    // ======================================

    {
        name: "Shirt For Putting On Your Torso",
        category: "clothes",
        emoji: "👕",
        price: 12.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Blue Leg Tubes",
        category: "clothes",
        emoji: "👖",
        price: 29.99,
        rating: 4,
        delivery: "FREE delivery"
    },

    {
        name: "Wearable Blanket For When Outside Is Cold",
        category: "clothes",
        emoji: "🧥",
        price: 59.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Fancy Torso Skirt Thing",
        category: "clothes",
        emoji: "👗",
        price: 32.99,
        rating: 4,
        delivery: "FREE delivery"
    },

    {
        name: "Head Hat With Baseball Energy",
        category: "clothes",
        emoji: "🧢",
        price: 15.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Foot Gloves 5 Pack",
        category: "clothes",
        emoji: "🧦",
        price: 11.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Human Hoodie Of Softness",
        category: "clothes",
        emoji: "👚",
        price: 39.99,
        rating: 4,
        delivery: "FREE delivery"
    },

    {
        name: "Leg Sleeves But Shorter",
        category: "clothes",
        emoji: "🩳",
        price: 19.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Business Shirt For Doing Business",
        category: "clothes",
        emoji: "👔",
        price: 27.99,
        rating: 4,
        delivery: "FREE delivery"
    },

    {
        name: "Foot Armor For Walking Outside",
        category: "clothes",
        emoji: "🥾",
        price: 69.99,
        rating: 5,
        delivery: "FREE delivery tomorrow"
    },


    // ======================================
    // FURNITURE
    // ======================================

    {
        name: "Professional Sitting Rectangle",
        category: "furniture",
        emoji: "🛋️",
        price: 299.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Chair With Corporate Ambitions",
        category: "furniture",
        emoji: "🪑",
        price: 89.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Extremely Large Sleeping Rectangle",
        category: "furniture",
        emoji: "🛏️",
        price: 199.99,
        rating: 4,
        delivery: "FREE delivery"
    },

    {
        name: "Box Where You Put The Stuff",
        category: "furniture",
        emoji: "🗄️",
        price: 109.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Wall Window But It's A Mirror",
        category: "furniture",
        emoji: "🪞",
        price: 79.99,
        rating: 4,
        delivery: "FREE delivery"
    },

    {
        name: "Kitchen Cart That Goes Wheeeee",
        category: "furniture",
        emoji: "🛒",
        price: 64.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Five Floor Book Storage Device",
        category: "furniture",
        emoji: "📚",
        price: 84.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Table For Coffee Because Apparently Coffee Needs A Table",
        category: "furniture",
        emoji: "🪵",
        price: 119.99,
        rating: 4,
        delivery: "FREE delivery"
    },

    {
        name: "Indoor Sun",
        category: "furniture",
        emoji: "💡",
        price: 44.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Giant Bed Sponge",
        category: "furniture",
        emoji: "🛏️",
        price: 249.99,
        rating: 5,
        delivery: "FREE delivery"
    },


    // ======================================
    // ELECTRONICS
    // ======================================

    {
        name: "Rectangle That Knows Things",
        category: "electronics",
        emoji: "📱",
        price: 249.99,
        rating: 4,
        delivery: "FREE delivery"
    },

    {
        name: "Music Ear Mufflers",
        category: "electronics",
        emoji: "🎧",
        price: 29.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Portable Hot Computer Brick",
        category: "electronics",
        emoji: "💻",
        price: 699.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Button Piano For Gamers",
        category: "electronics",
        emoji: "⌨️",
        price: 59.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Hand Mouse That Has No Actual Mouse",
        category: "electronics",
        emoji: "🖱️",
        price: 39.99,
        rating: 4,
        delivery: "FREE delivery"
    },

    {
        name: "Huge Glowing Rectangle Of Entertainment",
        category: "electronics",
        emoji: "📺",
        price: 399.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Wrist Computer That Thinks It's A Watch",
        category: "electronics",
        emoji: "⌚",
        price: 79.99,
        rating: 4,
        delivery: "FREE delivery"
    },

    {
        name: "Noise Box 3000",
        category: "electronics",
        emoji: "🔊",
        price: 34.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Professional Memory Capturing Machine",
        category: "electronics",
        emoji: "📷",
        price: 299.99,
        rating: 4,
        delivery: "FREE delivery"
    },

    {
        name: "Emergency Electricity Sandwich",
        category: "electronics",
        emoji: "🔌",
        price: 24.99,
        rating: 5,
        delivery: "FREE delivery"
    },


    // ======================================
    // BEAUTY
    // ======================================

    {
        name: "Face Decoration Starter Pack",
        category: "beauty",
        emoji: "💄",
        price: 24.99,
        rating: 4,
        delivery: "FREE delivery"
    },

    {
        name: "Finger Nail Engineering Laboratory",
        category: "beauty",
        emoji: "💅",
        price: 14.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Human Skin Maintenance Goo Collection",
        category: "beauty",
        emoji: "🧴",
        price: 29.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Mirror That Has Evolved A Lightbulb",
        category: "beauty",
        emoji: "🪞",
        price: 39.99,
        rating: 4,
        delivery: "FREE delivery"
    },

    {
        name: "Hair Wind Machine",
        category: "beauty",
        emoji: "💇",
        price: 49.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Smells Good Bath Water Package",
        category: "beauty",
        emoji: "🧼",
        price: 19.99,
        rating: 4,
        delivery: "FREE delivery"
    },

    {
        name: "Electric Teeth Scrubber",
        category: "beauty",
        emoji: "🪥",
        price: 34.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Face Goo And Other Face Things",
        category: "beauty",
        emoji: "🧖",
        price: 22.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Fancy Face Massaging Object",
        category: "beauty",
        emoji: "💆",
        price: 27.99,
        rating: 4,
        delivery: "FREE delivery"
    },

    {
        name: "Bag For Your Tiny Beauty Stuff",
        category: "beauty",
        emoji: "🧴",
        price: 16.99,
        rating: 5,
        delivery: "FREE delivery"
    },


    // ======================================
    // SPORTS
    // ======================================

    {
        name: "Round Kickable Sports Orb",
        category: "sports",
        emoji: "⚽",
        price: 21.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Orange Bouncy Hand Ball",
        category: "sports",
        emoji: "🏀",
        price: 24.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Pointy Throwy Sports Object",
        category: "sports",
        emoji: "🏈",
        price: 19.99,
        rating: 4,
        delivery: "FREE delivery"
    },

    {
        name: "Stick For Hitting A Ball Very Far",
        category: "sports",
        emoji: "🎾",
        price: 44.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Two Rackets And A Birdie Situation",
        category: "sports",
        emoji: "🏸",
        price: 29.99,
        rating: 4,
        delivery: "FREE delivery"
    },

    {
        name: "Heavy Things For Making Your Arms Angry",
        category: "sports",
        emoji: "🏋️",
        price: 79.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Floor Rectangle For Stretching Dramatically",
        category: "sports",
        emoji: "🧘",
        price: 19.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Head Protection For Going Zoom",
        category: "sports",
        emoji: "🚴",
        price: 49.99,
        rating: 4,
        delivery: "FREE delivery"
    },

    {
        name: "Table With Smaller Table Tennis On It",
        category: "sports",
        emoji: "🏓",
        price: 34.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Fist Cushions For Punching Problems",
        category: "sports",
        emoji: "🥊",
        price: 39.99,
        rating: 5,
        delivery: "FREE delivery"
    },


    // ======================================
    // BAGS
    // ======================================

    {
        name: "Back Sack For Carrying Your Stuff Around",
        category: "bags",
        emoji: "🎒",
        price: 39.99,
        rating: 5,
        delivery: "FREE delivery tomorrow"
    },

    {
        name: "Fancy Bag For Holding Other Bags Probably",
        category: "bags",
        emoji: "👜",
        price: 18.99,
        rating: 4,
        delivery: "FREE delivery"
    },

    {
        name: "Computer Bag For Your Expensive Rectangle",
        category: "bags",
        emoji: "💼",
        price: 44.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Big Box With Wheels For Leaving The Country",
        category: "bags",
        emoji: "🧳",
        price: 89.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "School Bag Full Of Homework Regret",
        category: "bags",
        emoji: "🎒",
        price: 27.99,
        rating: 4,
        delivery: "FREE delivery"
    },

    {
        name: "Tiny Bag For Tiny Things",
        category: "bags",
        emoji: "👝",
        price: 11.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Bag That Hangs There",
        category: "bags",
        emoji: "👜",
        price: 32.99,
        rating: 4,
        delivery: "FREE delivery"
    },

    {
        name: "Backpack For Walking Up A Mountain And Questioning Your Choices",
        category: "bags",
        emoji: "🎒",
        price: 64.99,
        rating: 5,
        delivery: "FREE delivery"
    },

    {
        name: "Bag Specifically For Your Money",
        category: "bags",
        emoji: "💰",
        price: 8.99,
        rating: 4,
        delivery: "FREE delivery"
    },

    {
        name: "Bag For Going Away For Two Days And Packing For Seven",
        category: "bags",
        emoji: "🧳",
        price: 49.99,
        rating: 5,
        delivery: "FREE delivery"
    },


    // ======================================
    // DEALS
    // ======================================

    {
        name: "Thing Is Cheap Please Buy Thing",
        category: "deals",
        emoji: "🔥",
        price: 9.99,
        rating: 5,
        delivery: "LIMITED TIME DEAL"
    },

    {
        name: "Ear Speakers But Discounted Because Yes",
        category: "deals",
        emoji: "🎧",
        price: 14.99,
        rating: 5,
        delivery: "LIMITED TIME DEAL"
    },

    {
        name: "Button Piano But It Costs Less Now",
        category: "deals",
        emoji: "⌨️",
        price: 19.99,
        rating: 4,
        delivery: "LIMITED TIME DEAL"
    },

    {
        name: "Back Sack Of Extreme Savings",
        category: "deals",
        emoji: "🎒",
        price: 17.99,
        rating: 5,
        delivery: "LIMITED TIME DEAL"
    },

    {
        name: "Torso Shirt But Economical",
        category: "deals",
        emoji: "👕",
        price: 7.99,
        rating: 4,
        delivery: "LIMITED TIME DEAL"
    },

    {
        name: "Plants But On Sale For Some Reason",
        category: "deals",
        emoji: "🌱",
        price: 10.99,
        rating: 5,
        delivery: "LIMITED TIME DEAL"
    },

    {
        name: "Small Indoor Sun Of Discount",
        category: "deals",
        emoji: "💡",
        price: 15.99,
        rating: 4,
        delivery: "LIMITED TIME DEAL"
    },

    {
        name: "Orange Bouncy Ball Of Financial Responsibility",
        category: "deals",
        emoji: "🏀",
        price: 12.99,
        rating: 5,
        delivery: "LIMITED TIME DEAL"
    },

    {
        name: "Face Goo Bundle Of Questionable Savings",
        category: "deals",
        emoji: "🧴",
        price: 18.99,
        rating: 5,
        delivery: "LIMITED TIME DEAL"
    },

    {
        name: "Chair But The Price Is Having A Mental Breakdown",
        category: "deals",
        emoji: "🪑",
        price: 49.99,
        rating: 4,
        delivery: "LIMITED TIME DEAL"
    }

];


// ==========================================
// GET PAGE ELEMENTS
// ==========================================

const productContainer =
    document.getElementById("productContainer");

const searchInput =
    document.getElementById("searchInput");

const searchButton =
    document.getElementById("searchButton");

const sortMenu =
    document.getElementById("sort");

const categoryTitle =
    document.getElementById("categoryTitle");

const categoryDescription =
    document.getElementById("categoryDescription");

const noResults =
    document.getElementById("noResults");


// ==========================================
// GET PARAMETERS FROM URL
// ==========================================

const params =
    new URLSearchParams(window.location.search);

const selectedCategory =
    params.get("category");

const urlSearch =
    params.get("search");


// ==========================================
// LOAD SEARCH FROM URL
// ==========================================

if (urlSearch) {

    searchInput.value =
        urlSearch;

}


// ==========================================
// CATEGORY NAMES
// ==========================================

const categoryNames = {

    all: "🛍️ All Products",
    gardening: "🌱 Gardening",
    clothes: "👕 Clothes",
    furniture: "🏠 Furniture",
    electronics: "💻 Electronics",
    beauty: "💄 Beauty",
    sports: "⚽ Sports",
    bags: "🎒 Bags",
    deals: "🔥 Today's Deals"

};


// ==========================================
// CREATE PRODUCT CARD
// ==========================================

function createProductCard(product) {

    const card =
        document.createElement("div");

    card.className =
        "product-card";


    // Product image

    const image =
        document.createElement("div");

    image.className =
        "fake-image";

    image.textContent =
        product.emoji;


    // Product name

    const name =
        document.createElement("h3");

    name.textContent =
        product.name;


    // Rating

    const rating =
        document.createElement("p");

    rating.className =
        "rating";

    rating.textContent =
        "⭐".repeat(product.rating) +
        "☆".repeat(5 - product.rating);


    // Price

    const price =
        document.createElement("p");

    price.className =
        "price";

    price.textContent =
        "$" + product.price.toFixed(2);


    // Delivery

    const delivery =
        document.createElement("p");

    delivery.textContent =
        product.delivery;


    // Button

    const button =
        document.createElement("button");

    button.textContent =
        "Add to Cart";

    button.addEventListener(
        "click",
        function () {

            addToCart(product);

        }
    );


    // Put everything inside card

    card.appendChild(image);
    card.appendChild(name);
    card.appendChild(rating);
    card.appendChild(price);
    card.appendChild(delivery);
    card.appendChild(button);


    return card;

}


// ==========================================
// DISPLAY PRODUCTS
// ==========================================

function displayProducts() {

    productContainer.innerHTML =
        "";


    // ======================================
    // GET SEARCH
    // ======================================

    const searchText =
        searchInput.value
        .toLowerCase()
        .trim();


    let filteredProducts;


    // ======================================
    // SEARCH = ALL PRODUCTS
    // ======================================

    if (searchText !== "") {

        filteredProducts =
            products.filter(
                function (product) {

                    return product.name
                        .toLowerCase()
                        .includes(searchText);

                }
            );

    }


    // ======================================
    // NO SEARCH = CATEGORY
    // ======================================

    else {

        filteredProducts =
            products.filter(
                function (product) {

                    if (
                        !selectedCategory ||
                        selectedCategory === "all"
                    ) {

                        return true;

                    }

                    return (
                        product.category ===
                        selectedCategory
                    );

                }
            );

    }


    // ======================================
    // SORT
    // ======================================

    if (sortMenu.value === "low") {

        filteredProducts.sort(
            function (a, b) {

                return a.price - b.price;

            }
        );

    }

    else if (sortMenu.value === "high") {

        filteredProducts.sort(
            function (a, b) {

                return b.price - a.price;

            }
        );

    }


    // ======================================
    // CREATE PRODUCT CARDS
    // ======================================

    filteredProducts.forEach(
        function (product) {

            const card =
                createProductCard(product);

            productContainer.appendChild(card);

        }
    );


    // ======================================
    // NO RESULTS
    // ======================================

    if (
        filteredProducts.length === 0
    ) {

        noResults.style.display =
            "block";

    }

    else {

        noResults.style.display =
            "none";

    }


    // ======================================
    // UPDATE TITLE
    // ======================================

    if (searchText !== "") {

        categoryTitle.textContent =
            "🔍 Search Results";

        categoryDescription.textContent =
            'Showing results for "' +
            searchInput.value +
            '"';

    }

    else if (
        selectedCategory &&
        categoryNames[selectedCategory]
    ) {

        categoryTitle.textContent =
            categoryNames[selectedCategory];

        categoryDescription.textContent =
            "Showing products in " +
            categoryNames[selectedCategory];

    }

    else {

        categoryTitle.textContent =
            "🛍️ All Products";

        categoryDescription.textContent =
            "Showing all Amuzon products";

    }

}


// ==========================================
// UPDATE SEARCH URL
// ==========================================

function updateSearchURL() {

    const searchText =
        searchInput.value.trim();


    const url =
        new URL(window.location.href);


    if (searchText !== "") {

        // Searching means ALL categories

        url.searchParams.delete(
            "category"
        );

        url.searchParams.set(
            "search",
            searchText
        );

    }

    else {

        // Search cleared

        url.searchParams.delete(
            "search"
        );

    }


    // Change URL without reloading

    window.history.replaceState(
        {},
        "",
        url
    );


    displayProducts();

}


// ==========================================
// LIVE SEARCH
// ==========================================

searchInput.addEventListener(
    "input",
    updateSearchURL
);


// ==========================================
// SEARCH BUTTON
// ==========================================

searchButton.addEventListener(
    "click",
    updateSearchURL
);


// ==========================================
// ENTER KEY
// ==========================================

searchInput.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {

            event.preventDefault();

            updateSearchURL();

        }

    }
);


// ==========================================
// SORT
// ==========================================

sortMenu.addEventListener(
    "change",
    displayProducts
);


// ==========================================
// INITIAL LOAD
// ==========================================

displayProducts();


// ==========================================
// CART
// ==========================================

let cart =
    JSON.parse(
        localStorage.getItem(
            "amuzonCart"
        )
    ) || [];


// ==========================================
// SAVE CART
// ==========================================

function saveCart() {

    localStorage.setItem(
        "amuzonCart",
        JSON.stringify(cart)
    );

    updateCartCount();

}


// ==========================================
// ADD TO CART
// ==========================================

function addToCart(product) {

    const existingProduct =
        cart.find(
            function (item) {

                return (
                    item.name ===
                    product.name
                );

            }
        );


    if (existingProduct) {

        existingProduct.quantity++;

    }

    else {

        cart.push({

            name: product.name,
            category: product.category,
            emoji: product.emoji,
            price: product.price,
            quantity: 1

        });

    }


    saveCart();


    alert(
        product.name +
        " added to cart 🛒"
    );

}


// ==========================================
// UPDATE CART COUNT
// ==========================================

function updateCartCount() {

    const cartCount =
        document.getElementById(
            "cartCount"
        );


    if (!cartCount) {

        return;

    }


    const count =
        cart.reduce(
            function (total, item) {

                return (
                    total +
                    item.quantity
                );

            },
            0
        );


    cartCount.textContent =
        count;

}


updateCartCount();
