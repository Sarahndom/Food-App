if (!window.supabaseClient) {

    const supabaseUrl = 'https://awgqtckyvjuebwmgpued.supabase.co';
    const supabaseKey = 'sb_publishable_a8owzcsHWyePjyerntu65Q_PWZNrjwt';

    // IMPORTANT: Get createClient from the global supabase object
    const { createClient } = window.supabase;

    // Create the actual client
    window.supabaseClient = createClient(supabaseUrl, supabaseKey);
}


// Define it globally so all pages can use it
window.showToast = function (message) {
    const toast = document.getElementById("toast");
    if (!toast) return; // Safety check

    toast.innerText = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);
};

// Shared Nav Count Function
function updateNavCount() {
    // Fetch the data from browser memory. If nothing exists, use an empty list [].
    const currentCart = JSON.parse(localStorage.getItem("quickEatsCart")) || [];

    // Loop through every item and add up all 'quantity' numbers (e.g., 2 Pizzas + 1 Coke = 3).
    const totalItems = currentCart.reduce((total, item) => total + item.quantity, 0);

    // Find the HTML element (the badge) in the navigation bar.
    const navCountElement = document.getElementById("nav-cart-count");

    // Safety check: Only proceed if the badge actually exists on the current page.
    if (navCountElement) {
        // Update the text inside the badge to show the total number of items.
        navCountElement.innerText = totalItems;

        // If the cart is empty (0), hide the badge. If it has items, make it visible.
        navCountElement.style.visibility = totalItems === 0 ? "hidden" : "visible";
    }
}

// updateNavCount()

