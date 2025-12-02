let cart = [];
let modal = document.getElementById("cartModal");
let closeBtn = document.getElementById("closeCart");
let openBtn = document.getElementById("openCart");

function addToCart(name, price) {
    cart.push({name, price});
    document.getElementById("count").textContent = cart.length;
}

openBtn.onclick = () => {
    modal.classList.remove("hidden");

    let list = document.getElementById("cartList");
    list.innerHTML = "";

    let total = 0;

    cart.forEach(item => {
        let li = document.createElement("li");
        li.className = "flex justify-between border-b pb-2";
        li.textContent = `${item.name} - ${item.price} €`;
        list.appendChild(li);

        total += item.price;
    });

    document.getElementById("total").textContent = total;
};

closeBtn.onclick = () => {
    modal.classList.add("hidden");
};

// ✅ BOUTON COMMANDER → WhatsApp
document.querySelector("#orderButton").onclick = () => {
    if (cart.length === 0) {
        alert("Votre panier est vide !");
        return;
    }

    let message = "Bonjour, je souhaite passer une commande:%0A%0A";

    cart.forEach(item => {
        message += `• ${item.name} - ${item.price}€%0A`;
    });

    message += `%0ATotal : ${document.getElementById("total").textContent} €`;

    // Mets ici ton numéro WhatsApp
    const phone = "YOUR_NUMBER_HERE"; 221763281301

    const url = `https://wa.me/${phone}?text=${message}`;
    window.open(url, "_blank");
};
