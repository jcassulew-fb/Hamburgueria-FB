const menu = document.getElementById("menu")
const cartBtn = document.getElementById("cart-btn")
const cartModal = document.getElementById("cart-modal")
const cartItemsContainer = document.getElementById("cart-items")
const cartTotal = document.getElementById("cart-total")
const checkoutBtn = document.getElementById("checkout-btn")
const closeModalBtn = document.getElementById("close-modal-btn")
const cartCount = document.getElementById("cart-count")
const addressInput = document.getElementById("address")
const addressWarn= document.getElementById("adress-warn")

let cart = [];

//Abrir o modal do carrinho quando o botão for clicado
cartBtn.addEventListener("click", function() {
    updateCardModal();
    cartModal.style.display = "flex"
})

//Fchar o modal do carrinho quandoclicar fora do modal
cartModal.addEventListener("click", function(event) {
    if (event.target === cartModal) {
        cartModal.style.display = "none"
    }
})

closeModalBtn.addEventListener("click", function() {
    cartModal.style.display = "none"
})

menu.addEventListener("click", function(event) {
   let parentButton = event.target.closest(".add-to-cart-btn")  
   if (parentButton) {
       const name = parentButton.getAttribute("data-name")
       const price = parseFloat(parentButton.getAttribute("data-price"))
       //adicionar o item ao carrinho
         addToCart(name, price)
   }
})

// Função para adicionar no carinho

function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ 
            name, 
            price, 
            quantity: 1 
        });
    }

    updateCardModal();
}

// Função para atualizar o carrinho
function updateCardModal() {
    cartItemsContainer.innerHTML = "";
    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        const cartItemElement = document.createElement("div");
        cartItemElement.classList.add("flex", "justify-between", "mb-4", "flex-col");

        cartItemElement.innerHTML = `
            <div class="flex justify-between">
                <div>
                    <p class="font-medium">${item.name}</p>
                    <p> Qtd: ${item.quantity}</p>
                    <p class="font-medium mt-2">${item.price.toFixed(0)} Kz</p>
                </div>

                <button class="remove-from-cart-btn" data-name="${item.name}">
                Remover
                </button>

            </div>
            
        `;

        cartItemsContainer.appendChild(cartItemElement);
    });

    cartTotal.textContent = total.toFixed(2);
    cartCount.textContent = count;
}

//Remover item do carrinho
cartItemsContainer.addEventListener("click", function(event) {
    if (event.target.classList.contains("remove-from-cart-btn")) {
        const name = event.target.getAttribute("data-name");
        removeItemCart(name);
    }
});

function removeItemCart(name) {
    const index = cart.findIndex(item => item.name === name);
    if (index !== -1) {
        const item = cart[index];
        if (item.quantity > 1) {
            item.quantity -= 1;
            updateCardModal();
            return;
        } else {
            cart.splice(index, 1);
             updateCardModal();
        }
    }
}

addressInput.addEventListener("input", function(event) {
    let inputValue = event.target.value;

    if(inputValue !== ""){
        addressWarn.classList.add("hidden")
        addressInput.classList.remove("border-red-500") 
       }
    })   

    //Finalizar pedido

    checkoutBtn.addEventListener("click", function() {

        const isOpen = checkRestaurantOpen();
        if (!isOpen){
            Toastify({
                        text: "Ops o restaurante esta fechado!",
                        duration: 3000,
                        close: true,
                        gravity: "top",
                        position: "right",
                        stopOnFocus: true,
                        style: {
                         background: "#ef4444",
                     },
            }).showToast();

        return;
        }

       if (cart.length === 0) {
             Toastify({
                        text: "O carrinho está vazio. Adicione itens!",
                        duration: 3000,
                        close: true,
                        gravity: "top",
                        position: "right",
                        stopOnFocus: true,
                        style: {
                         background: "#ef4444",
                     },
            }).showToast();

    return;
}

        if (addressInput.value === ""){
            addressWarn.classList.remove("hidden")
             addressInput.classList.add("border-red-500") 
             return;
        }

    //Enviar o pedido para api do whatsapp
const cartItems = cart.map((item, index) =>
    `${item.name} - Quantidade: ${item.quantity} -Preço unitário: ${item.price.toFixed(0)} Kz | `
).join("");

const total = cart.reduce(
    (soma, item) => soma + item.price * item.quantity,
    0
);

const message =
    `Olá, FB Hamburguer! Gostaria de fazer este pedido: | ` +
    `${cartItems}` +
    `TOTAL: ${total.toFixed(0)} Kz |       ...... ` +
    `Meu Endereço: ${addressInput.value} | ` +
    `----Obrigado!---`;

const phone = "244935469405";

window.open(
    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
    "_blank"
);

cart = [];
updateCardModal();

})




//Verificar se o restaurante está aberto
    function checkRestaurantOpen(){
        const data = new Date();
        const hora = data.getHours();
        return hora >= 18 && hora < 01; // Retorna true se estiver entre 18h e 22h
    }
    
    const spanItem = document.getElementById("date-span")
    const isOpen = checkRestaurantOpen();
    if (isOpen){
        spanItem.classList.remove("bg-red-500");
        spanItem.classList.add("bg-green-500")
    } else{
        spanItem.classList.remove("bg-green-500");
        spanItem.classList.add("bg-red-500")    
    }