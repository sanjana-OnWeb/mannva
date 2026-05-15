
const buttons = document.querySelectorAll(".product-bottom button");

buttons.forEach((button, index) => {
    button.addEventListener("click", () => {

        const card = button.closest(".product-card");

        const product = {
            name: card.querySelector("h3").innerText,
            price: card.querySelector("h4").innerText,
        };

       window.cart.push(product);
       window.saveCart();

        alert(product.name + " added to cart 👍");
    });
});