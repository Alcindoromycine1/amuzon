// ==========================================
// AMUZON CART
// ==========================================

// Get cart from localStorage
let cart = JSON.parse(
    localStorage.getItem("amuzonCart")
) || [];


// ==========================================
// PAGE ELEMENTS
// ==========================================

const cartContainer =
    document.getElementById("cartContainer");

const cartTotal =
    document.getElementById("cartTotal");


// ==========================================
// SAVE CART
// ==========================================

function saveCart() {

    localStorage.setItem(
        "amuzonCart",
        JSON.stringify(cart)
    );

}


// ==========================================
// DISPLAY CART
// ==========================================

function displayCart() {

    cartContainer.innerHTML = "";


    // Empty cart

    if (cart.length === 0) {

        cartContainer.innerHTML = `
            <div class="empty-cart">
                <h2>Your cart is emptier than my brain 🧠</h2>
                <p>There is absolutely nothing in here.</p>

                <a href="products.html">
                    <button>Go Shopping</button>
                </a>
            </div>
        `;

        cartTotal.innerHTML = "";

        return;
    }


    // ======================================
    // PRODUCTS
    // ======================================

    cart.forEach(function (item, index) {

        const cartItem =
            document.createElement("div");

        cartItem.className =
            "cart-item";


        // Emoji

        const image =
            document.createElement("div");

        image.className =
            "fake-image";

        image.textContent =
            item.emoji;


        // Name

        const name =
            document.createElement("h2");

        name.textContent =
            item.name;


        // Price

        const price =
            document.createElement("p");

        price.className =
            "price";

        price.textContent =
            "$" + item.price.toFixed(2);


        // Quantity

        const quantity =
            document.createElement("p");

        quantity.textContent =
            "Quantity: " + item.quantity;


        // Minus button

        const minus =
            document.createElement("button");

        minus.textContent =
            "−";


        minus.addEventListener(
            "click",
            function () {

                changeQuantity(index, -1);

            }
        );


        // Plus button

        const plus =
            document.createElement("button");

        plus.textContent =
            "+";


        plus.addEventListener(
            "click",
            function () {

                changeQuantity(index, 1);

            }
        );


        // Remove button

        const remove =
            document.createElement("button");

        remove.textContent =
            "Remove";


        remove.addEventListener(
            "click",
            function () {

                removeItem(index);

            }
        );


        // Quantity controls

        const controls =
            document.createElement("div");

        controls.className =
            "cart-controls";

        controls.appendChild(minus);
        controls.appendChild(quantity);
        controls.appendChild(plus);


        // Add everything

        cartItem.appendChild(image);
        cartItem.appendChild(name);
        cartItem.appendChild(price);
        cartItem.appendChild(controls);
        cartItem.appendChild(remove);


        cartContainer.appendChild(cartItem);

    });


    // ======================================
    // TOTAL
    // ======================================

    let total = 0;

    cart.forEach(function (item) {

        total +=
            item.price * item.quantity;

    });


    cartTotal.innerHTML = `
        <h2>
            Total: $${total.toFixed(2)}
        </h2>

        <button id="checkoutButton">
            Proceed To Checkout 💳
        </button>
    `;


    // Checkout button

    document
        .getElementById("checkoutButton")
        .addEventListener(
            "click",
            function () {

                alert(
                    "Checkout isn't real yet 😭"
                );

            }
        );

}


// ==========================================
// CHANGE QUANTITY
// ==========================================

function changeQuantity(index, amount) {

    cart[index].quantity += amount;


    // Remove if quantity reaches zero

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }


    saveCart();

    displayCart();

}


// ==========================================
// REMOVE ITEM
// ==========================================

function removeItem(index) {

    cart.splice(index, 1);

    saveCart();

    displayCart();

}


// ==========================================
// INITIAL LOAD
// ==========================================

displayCart();
