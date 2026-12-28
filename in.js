// SHOPPING CART

let cart = [];


function addToCart(name, price) {

    cart.push({
        name: name,
        price: price
    });

    document.getElementById("cartCount").innerText = cart.length;

    alert(name + " Added To Cart Successfully!");

}


// SHOW CART

function showCart() {

    if (cart.length === 0) {
        alert("Your Cart Is Empty!");
        return;
    }

    let total = 0;

    let message = "YOUR SHOPPING CART\n\n";

    cart.forEach((item, index) => {

        message += `${index + 1}. ${item.name} - ₹${item.price}\n`;

        total += item.price;

    });

    message += `\nTotal Amount: ₹${total}`;

    alert(message);

}


// SEARCH PRODUCTS

function searchProducts() {

    let input = document.getElementById("searchInput").value.toLowerCase();

    let products = document.querySelectorAll(".product-card");

    products.forEach(product => {

        let name = product.querySelector("h3").innerText.toLowerCase();

        if (name.includes(input)) {

            product.style.display = "block";

        } else {

            product.style.display = "none";

        }

    });

}


// LOGIN

function showLogin() {

    let name = prompt("Enter Your Name:");

    if (name) {
        alert("Welcome " + name + "!");
    }

}


// WISHLIST

function showWishlist() {

    alert("Welcome To Your Wishlist!");

}