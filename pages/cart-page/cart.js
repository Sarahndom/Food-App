
// This tells the checkout page: "Go look in the browser memory for the items"
let cart = JSON.parse(localStorage.getItem("quickEatsCart")) || [];

// DOM elements
const foodName = document.getElementById("display-food-name");
const displayP = document.getElementById("display-price");
const totalPrice = document.getElementById("total-price");
const payAmount = document.getElementById("pay-amount");
const itemCount = document.getElementById("itemCount");
const plusBtn = document.getElementById('plusBtn');
const minusBtn = document.getElementById('minusBtn');
const nxtBtn = document.querySelector(".nxt-btn");
const account = document.querySelector(".acct");
const cartContainer = document.getElementById('cart-container');
const confirmOrderBtn = document.getElementById('confirmOrderBtn');
const cartError = document.querySelector('.status-box .error-message');

const userForm = document.getElementById("form");
const successOverlay = document.getElementById('successOverlay');
const closeSuccess = document.getElementById('closeSuccess');

const errors = document.querySelectorAll('.err-message');
const inputs = document.querySelectorAll('form input[type="text"]');
const deliveryAddress = document.querySelector('.deliveryAdd');


// ===== RENDER CART =====
function renderCart() {

    if (!foodName) return;

    foodName.innerHTML = "";
    let currentTotal = 0;
    let summaryText = "";

    cart.forEach(item => {

        const itemTotal = item.price * item.quantity;

        const span = document.createElement('span');
        span.innerText = `(${item.quantity}) ${item.name}: ₦${itemTotal} | `;
        foodName.appendChild(span);

        currentTotal += itemTotal;

        summaryText += `${item.quantity}x ${item.name} (₦${itemTotal}), `;
    });

    itemCount.innerText = cart.reduce((t, item) => t + item.quantity, 0);
    totalPrice.innerText = "₦" + currentTotal;
    displayP.innerText = "₦" + currentTotal;
    payAmount.innerText = "₦" + currentTotal;

    document.getElementById('cart-details-input').value =
        summaryText + " Total: ₦" + currentTotal;
}

// Initial render
renderCart();


// ===== QUANTITY CONTROLS =====
plusBtn.addEventListener('click', function () {
    if (cart.length > 0) {
        cart[cart.length - 1].quantity += 1;
        localStorage.setItem("quickEatsCart", JSON.stringify(cart));
        renderCart();

        updateNavCount();
    }
});

minusBtn.addEventListener('click', function () {
    if (cart.length > 0) {

        const lastItem = cart[cart.length - 1];

        if (lastItem.quantity > 1) {
            lastItem.quantity -= 1; // Decrease number
        } else {
            cart.pop(); // Remove item entirely if quantity is 1
        }

        // Save the updated (reduced) cart to storage
        localStorage.setItem("quickEatsCart", JSON.stringify(cart));

        // Refresh the list on the page
        renderCart();

        // RE-CALCULATE THE NAV NUMBER
        updateNavCount();
    }
});


// ===== NEXT BUTTON (PAYMENT TOGGLE) =====
nxtBtn.addEventListener('click', function (e) {
    e.preventDefault();

    if (cart.length === 0) {
        cartError.style.display = "block";
        return;
    }

    cartError.style.display = "none";

    if (account.style.display === "none" || account.style.display === "") {
        account.style.display = "block";
        cartContainer.style.display = "none";
        confirmOrderBtn.style.display = "block";
    } else {
        account.style.display = "none";
        cartContainer.style.display = "block";
        confirmOrderBtn.style.display = "none";
    }
});



// ===== FORM VALIDATION =====
function validateAll() {
    let allValid = true;

    inputs.forEach((input, index) => {

        const currentError = errors[index];

        if (input.value.trim() === "") {
            currentError.style.display = "block";
            input.style.border = "1px solid red";
            allValid = false;
        } else {
            currentError.style.display = "none";
            input.style.border = "1px solid #ddd";
        }
    });

    return allValid;
}

deliveryAddress.addEventListener('click', function (e) {
    e.preventDefault();
    validateAll();

    // to save the user address
    const addressData = {
        address: document.getElementById('address').value,
        city: document.getElementById('city').value,
        zip: document.getElementById('zip').value
    }
    localStorage.setItem("savedAddress", JSON.stringify(addressData));
    // alert("Address saved successfully");

});






// ===== FORM SUBMIT =====
userForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    // Basic Validation
    if (!validateAll()) return;


    // Prepare Formspree Data
    const formData = new FormData(userForm);


    try {
        // Save to Supabase (Database) 
        //this first so if it fails, catch the error before sending emails
        const { error: sbError } = await supabaseClient
            .from('orders')
            .insert([
                {
                    items: JSON.stringify(cart),
                    total_price: parseFloat(totalPrice.innerText.replace('₦', '')),
                    address: document.getElementById('address').value,
                    city: document.getElementById('city').value,
                    zip: document.getElementById('zip').value
                }
            ]);

        if (sbError) throw new Error("Supabase Error: " + sbError.message);



        // --- Send to Formspree (Email) ---
        const response = await fetch(userForm.action, {
            method: userForm.method,
            body: formData,
            headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
            // ---Cleanup & Success ---
            successOverlay.style.display = "flex";

            // Clear everything
            cart = [];
            localStorage.removeItem("quickEatsCart");
            renderCart();
            if (typeof updateNavCount === "function")
                updateNavCount(); // Keep Nav in sync

        } else {
            alert("Order sent to database, but email notification failed.");
        }

    } catch (err) {
        console.error(err);
        alert("Transaction failed: " + err.message);
    }
});

// ===== CLOSE SUCCESS =====
closeSuccess.addEventListener('click', function () {
    successOverlay.style.display = "none";
    window.location.href = "../../index.html";
});
