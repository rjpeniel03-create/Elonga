let count = 0;

function addToCart() {
    count++;
    const cartCountElem = document.getElementById("cart-count");
    if (cartCountElem) {
        cartCountElem.textContent = count;
    }
}    