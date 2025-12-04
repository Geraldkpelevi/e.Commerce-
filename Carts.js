function createCartRows() {
    const cartsData = JSON.parse(localStorage.getItem("carts")) || [];
    const cartBody = document.querySelector(".cart-body");

    cartBody.innerHTML = ""; // clear previous rows

    cartsData.forEach((cartProduct) => {

        // ensure quantity exists
        if (!cartProduct.quantity) cartProduct.quantity = 1;

        const cartDiv = document.createElement("div");
        cartDiv.style.display = "grid";
        cartDiv.style.gridTemplateColumns = "repeat(5, 1fr)";
        cartDiv.style.boxShadow = "0 0 1px black";
        cartDiv.style.height = "70px";

        const section1 = document.createElement("section");
        section1.classList.add("cartFlexContainer");

        const section2 = document.createElement("section");
        section2.classList.add("cartFlexContainer");

        const section3 = document.createElement("section");
        section3.classList.add("cartFlexContainer");

        const section4 = document.createElement("section");
        section4.classList.add("cartFlexContainer");

        const section5 = document.createElement("section");
        section5.classList.add("cartFlexContainer");

        const img = document.createElement("img");
        img.src = cartProduct.image;
        img.style.width = "50px";
        img.style.height = "50px";
        img.style.borderRadius = "50%";
        section1.appendChild(img);

        const h4 = document.createElement("h4");
        h4.innerText = cartProduct.name.slice(0, 10);
        section2.appendChild(h4);

        const p = document.createElement("p");
        p.innerText = "$" + cartProduct.price;
        section3.appendChild(p);

        const input = document.createElement("input");
        input.type = "number";
        input.value = cartProduct.quantity;
        input.min = 1;
        input.style.border = "none";
        input.style.textAlign = "center";
        input.style.outline = "none";
        input.style.width = "40px";
        input.style.marginLeft = "40px";

        // ✔️ update quantity + recalc total
        input.addEventListener("change", (e) => {
            const newQty = parseInt(e.target.value);

            // prevent zero or negative value
            if (newQty <= 0) {
                e.target.value = cartProduct.quantity;
                return;
            }

            cartProduct.quantity = newQty;
            localStorage.setItem("carts", JSON.stringify(cartsData));
            calculateTotal();
        });

        section4.appendChild(input);

        // delete icon
        section5.innerHTML = `<i class="bi bi-trash3-fill"></i>`;
        section5.style.fontSize = "20px";
        section5.style.color = "rgba(249, 100, 100, 1)";
        section5.onclick = () => removeProductFromCart(cartProduct.id);

        cartDiv.appendChild(section1);
        cartDiv.appendChild(section2);
        cartDiv.appendChild(section3);
        cartDiv.appendChild(section4);
        cartDiv.appendChild(section5);

        cartBody.appendChild(cartDiv);
    });

    calculateTotal(); // ✔️ update total after building rows
}


function removeProductFromCart(id) {
    let cartsData = JSON.parse(localStorage.getItem("carts")) || [];

    cartsData = cartsData.filter(cart => cart.id !== id);

    localStorage.setItem("carts", JSON.stringify(cartsData));

    const cartBody = document.querySelector(".cart-body");
    cartBody.innerHTML = "";

    fnOnLoad();
    calculateTotal(); // ✔️ refresh total
}


function fnOnLoad() {
    const cartsData = JSON.parse(localStorage.getItem("carts")) || [];
    const main = document.querySelector("main");
    const div = document.getElementById("noProduct");

    if (cartsData.length > 0) {
        main.style.display = "block";
        div.style.display = "none";
        createCartRows();
    } else {
        main.style.display = "none";
        div.style.display = "block";
        document.getElementById("totalAmount").innerText = "0.00";
    }
}

function calculateTotal() {
    const cartsData = JSON.parse(localStorage.getItem("carts")) || [];
    let total = 0;

    cartsData.forEach(item => {
        total += item.price * (item.quantity || 1);
    });

    document.getElementById("totalAmount").innerText = total.toFixed(2);
}
