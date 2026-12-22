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

                <button>Remover</button>

            </div>
            
        `;

        cartItemsContainer.appendChild(cartItemElement);
    });

    cartTotal.textContent = total.toFixed(2);
    cartCount.textContent = count;
}