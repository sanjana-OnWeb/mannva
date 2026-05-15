let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}





function displayCart() {

    const container = document.getElementById("cart-container");

    if (!container) return;





    container.innerHTML = "";





    if (cart.length === 0) {

        container.innerHTML = `
        
        <h2 style="
            text-align:center;
            width:100%;
            color:#1b4332;
        ">
            Your cart is empty 🛒
        </h2>
        
        `;

        return;
    }





    cart.forEach((item, index) => {

        const div = document.createElement("div");

        div.classList.add("product-card");





        div.innerHTML = `
        
        <div class="product-info">

            <h3>${item.name}</h3>

            <div class="product-bottom">

                <h4>${item.price}</h4>

                <button onclick="removeItem(${index})">
                    Remove
                </button>

            </div>

        </div>
        
        `;





        container.appendChild(div);

    });

}





function removeItem(index) {

    cart.splice(index, 1);

    saveCart();

    displayCart();

}





displayCart();