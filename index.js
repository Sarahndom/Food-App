function updateCardUI(card, name) {
    const cart = JSON.parse(localStorage.getItem("quickEatsCart")) || [];
    const item = cart.find(i => i.name === name);


    const initBtn = card.querySelector('.order-init-btn');
    const controls = card.querySelector('.quantity-controls');
    const qtyText = card.querySelector('.qty-display');


    if (item && item.quantity > 0) {
        initBtn.classList.add('hide');
        controls.classList.remove('hide');
        qtyText.innerText = `QTY: ${item.quantity}`;
    } else {
        initBtn.classList.remove('hide');
        controls.classList.add('hide');
    }




    // // INITIAL RUN: Loop through all cards on page load to set correct UI
    // document.querySelectorAll('.card').forEach(card => {
    //     const name = card.querySelector('h3').innerText.toUpperCase();
    //     updateCardUI(card, name);

    // });


}



// Order Button Click
document.querySelectorAll('.order-init-btn').forEach(initBtn => {

    initBtn.addEventListener('click', (e) => {
        e.preventDefault()

        console.log('I Worked!!')

        const card = e.target.closest('.card');
        const name = card.querySelector('h3').innerText.toUpperCase();
        const price = parseInt(card.querySelector('p').innerText.replace('₦', ''));

        let cart = JSON.parse(localStorage.getItem("quickEatsCart")) || [];
        cart.push({
            name,
            price,
            quantity: 1
        });

        localStorage.setItem("quickEatsCart", JSON.stringify(cart));

        updateCardUI(card, name);
        updateNavCount();
    })

})



// Plus Button
document.querySelectorAll('.orderPBtn').forEach(btn => {

    btn.addEventListener('click', async (e) => {

        const card = e.target.closest('.card');
        const name = card.querySelector('h3').innerText.toUpperCase();
        let cart = JSON.parse(localStorage.getItem("quickEatsCart")) || [];

        const item = cart.find(i => i.name === name);
        if (item) item.quantity++;

        localStorage.setItem("quickEatsCart", JSON.stringify(cart));
        updateCardUI(card, name);
        updateNavCount();

    });

});


// Minus Button
document.querySelectorAll('.orderMBtn').forEach(btn => {

    btn.addEventListener('click', async (e) => {

        const card = e.target.closest('.card');
        const name = card.querySelector('h3').innerText.toUpperCase();
        let cart = JSON.parse(localStorage.getItem("quickEatsCart")) || [];

        const index = cart.findIndex(i => i.name === name);
        if (index !== -1) {
            if (cart[index].quantity > 1) {
                cart[index].quantity -= 1;
            } else {
                cart.splice(index, 1);
            }
        }

        localStorage.setItem("quickEatsCart", JSON.stringify(cart));
        updateCardUI(card, name);
        updateNavCount();

    })
})


// INITIAL RUN: Loop through all cards on page load to set correct UI
// document.querySelectorAll('.card').forEach(card => {
//     const name = card.querySelector('h3').innerText.toUpperCase();
//     updateCardUI(card, name);

// });
