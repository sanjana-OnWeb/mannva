let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

function saveWishlist() {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
}





const heartButtons = document.querySelectorAll(".product-image i");

heartButtons.forEach((heart) => {

    const card = heart.closest(".product-card");

    const productName = card.querySelector("h3").innerText;





    // KEEP HEART RED AFTER REFRESH

    const exists = wishlist.find(item => item.name === productName);

    if (exists) {
        heart.style.color = "red";
    }





    // HEART CLICK

    heart.addEventListener("click", () => {

        const product = {
            name: card.querySelector("h3").innerText,
            price: card.querySelector("h4").innerText,
            image: card.querySelector("img").src
        };

        const alreadyExists = wishlist.find(
            item => item.name === product.name
        );





        // REMOVE

        if (alreadyExists) {

            wishlist = wishlist.filter(
                item => item.name !== product.name
            );

            heart.style.color = "#777";

        }





        // ADD

        else {

            wishlist.push(product);

            heart.style.color = "red";

        }

        saveWishlist();

    });

});







function displayWishlist() {

    const container = document.getElementById("wishlist-container");

    if (!container) return;





    container.innerHTML = "";





    if (wishlist.length === 0) {

        container.innerHTML = `
        
        <h2 style="
            text-align:center;
            width:100%;
            color:#1b4332;
        ">
            Your wishlist is empty ❤️
        </h2>
        
        `;

        return;
    }





    wishlist.forEach((item, index) => {

        const div = document.createElement("div");

        div.classList.add("product-card");





        div.innerHTML = `
        
        <div class="product-image">

            <img src="${item.image}">

        </div>





        <div class="product-info">

            <h3>${item.name}</h3>

            <div class="product-bottom">

                <h4>${item.price}</h4>

                <button onclick="removeWishlist(${index})">
                    Remove
                </button>

            </div>

        </div>
        
        `;





        container.appendChild(div);

    });

}





function removeWishlist(index) {

    wishlist.splice(index, 1);

    saveWishlist();

    displayWishlist();

}





displayWishlist();