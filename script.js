document.addEventListener('DOMContentLoaded', () => {
    let cart = [];

    // 1. Bottle vs Eco-Refill Price Toggle
    const productCards = document.querySelectorAll('.product-card');

    productCards.forEach(card => {
        const optBtns = card.querySelectorAll('.opt-btn');
        const priceEl = card.querySelector('.price');
        const bottlePrice = parseFloat(card.dataset.bottle);
        const refillPrice = parseFloat(card.dataset.refill);

        optBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                optBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const type = btn.dataset.type;
                const activePrice = type === 'refill' ? refillPrice : bottlePrice;
                priceEl.textContent = `$${activePrice.toFixed(2)}`;
            });
        });

        // 2. Add to Cart Logic
        const addBtn = card.querySelector('.add-to-cart');
        addBtn.addEventListener('click', () => {
            const name = card.dataset.name;
            const activeType = card.querySelector('.opt-btn.active').dataset.type;
            const label = activeType === 'refill' ? 'Eco Refill Pouch' : 'Glass Bottle';
            const price = activeType === 'refill' ? refillPrice : bottlePrice;

            cart.push({ name, label, price });
            updateCartUI();
            openCart();
        });
    });

    // 3. Cart Drawer Controls
    const cartDrawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('overlay');
    const cartBtn = document.getElementById('cart-btn');
    const closeCartBtn = document.getElementById('close-cart');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCountEl = document.getElementById('cart-count');
    const cartTotalEl = document.getElementById('cart-total');

    function openCart() {
        cartDrawer.classList.add('open');
        overlay.classList.add('active');
    }

    function closeCart() {
        cartDrawer.classList.remove('open');
        overlay.classList.remove('active');
    }

    cartBtn.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    overlay.addEventListener('click', closeCart);

    function updateCartUI() {
        cartCountEl.textContent = cart.length;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-msg">Your cart is currently empty.</p>';
            cartTotalEl.textContent = '$0.00';
            return;
        }

        let total = 0;
        cartItemsContainer.innerHTML = '';

        cart.forEach((item, index) => {
            total += item.price;
            const itemDiv = document.createElement('div');
            itemDiv.classList.add('cart-item');
            itemDiv.innerHTML = `
                <div>
                    <h4>${item.name}</h4>
                    <small>${item.label} — $${item.price.toFixed(2)}</small>
                </div>
                <button class="remove-item" data-index="${index}">Remove</button>
            `;
            cartItemsContainer.appendChild(itemDiv);
        });

        cartTotalEl.textContent = `$${total.toFixed(2)}`;

        // Remove item event
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = e.target.dataset.index;
                cart.splice(idx, 1);
                updateCartUI();
            });
        });
    }

    // Checkout Button Alert
    document.getElementById('checkout-btn').addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Please add an eco-friendly product to your cart first!');
        } else {
            alert('Thank you for choosing Al-Faiz Eco-Friendly! Your order demo is complete.');
            cart = [];
            updateCartUI();
            closeCart();
        }
    });

    // 4. Interactive Skin Quiz
    const openQuizBtn = document.getElementById('open-quiz-btn');
    openQuizBtn.addEventListener('click', () => {
        document.getElementById('quiz-section').scrollIntoView({ behavior: 'smooth' });
    });

    const quizChoices = document.querySelectorAll('.quiz-choice');
    const quizResult = document.getElementById('quiz-result');

    quizChoices.forEach(choice => {
        choice.addEventListener('click', () => {
            const recommendation = choice.dataset.rec;
            quizResult.classList.remove('hidden');
            quizResult.innerHTML = `✨ Recommended for you: <strong>${recommendation}</strong> — Scroll up to try it in a Glass Bottle or Eco Refill!`;
        });
    });
});
