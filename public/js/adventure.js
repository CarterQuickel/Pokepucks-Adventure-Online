/* Toggle the adventure map between its normal view and a modal lightbox. */
(function () {
    const button = document.getElementById('map-zoom');
    const mapColumn = document.querySelector('.map-column');

    if (!button || !mapColumn) {
        return;
    }

    function setZoomed(zoomed) {
        mapColumn.classList.toggle('map-zoomed', zoomed);
        document.body.classList.toggle('map-lightbox-open', zoomed);
        mapColumn.setAttribute('aria-modal', String(zoomed));
        button.setAttribute('aria-pressed', String(zoomed));
        button.setAttribute('aria-label', zoomed ? 'Close expanded map' : 'Open expanded map');
        button.querySelector('.map-zoom-label').textContent = zoomed ? 'Zoom out' : 'Zoom in';
        button.querySelector('.map-zoom-icon').textContent = zoomed ? '−' : '+';

        if (zoomed) {
            button.focus();
        }
    }

    button.addEventListener('click', function () {
        setZoomed(!mapColumn.classList.contains('map-zoomed'));
    });

    document.addEventListener('click', function (event) {
        if (mapColumn.classList.contains('map-zoomed') && !mapColumn.contains(event.target)) {
            setZoomed(false);
        }
    });

    document.addEventListener('keydown', function (event) {
        if (!mapColumn.classList.contains('map-zoomed')) {
            return;
        }

        if (event.key === 'Escape') {
            setZoomed(false);
            button.focus();
        } else if (event.key === 'Tab') {
            event.preventDefault();
            button.focus();
        }
    });
})();

let shoppingCart = {};

(function () {
    const sidePanel = document.getElementById('side-panel');
    const pokeMartButton = document.getElementById('poke-mart');

    if (!sidePanel || !pokeMartButton) {
        return;
    }

    const defaultContent = sidePanel.querySelector('.side-panel-default');
    const martContent = sidePanel.querySelector('.poke-mart-content');

    if (!defaultContent || !martContent) {
        return;
    }

    const closeButton = martContent.querySelector('#close-poke-mart');
    const viewCartButton = martContent.querySelector('#view-cart-button');

    function closeCart() {
        const cart = document.getElementById('cart-contents');
        const mask = document.getElementById('item-listing-window-mask');
        if (cart) cart.remove();
        if (mask) mask.remove();
    }

    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function cartTotalCost() {
        return Object.keys(shoppingCart).reduce((sum, item) => {
            const listing = marketListings.find(l => l.name === item);
            return sum + (listing ? shoppingCart[item] * listing.cost : 0);
        }, 0);
    }

    function renderCart() {
        let cart = document.getElementById('cart-contents');
        if (!cart) {
            cart = el('div', 'cart-contents');
            cart.id = 'cart-contents';
            cart.setAttribute('role', 'dialog');
            cart.setAttribute('aria-modal', 'true');
            cart.setAttribute('aria-label', 'Shopping cart');
            document.body.appendChild(cart);
        }
        cart.replaceChildren();

        const names = Object.keys(shoppingCart);
        const count = names.reduce((n, item) => n + shoppingCart[item], 0);

        const header = el('div', 'cart-header');
        const title = el('h3', 'cart-title', 'Shopping Cart');
        title.appendChild(el('span', 'cart-count', String(count)));
        const x = el('button', 'cart-close', '×');
        x.type = 'button';
        x.setAttribute('aria-label', 'Close cart');
        x.addEventListener('click', closeCart);
        header.append(title, x);
        cart.appendChild(header);

        const list = el('ul', 'cart-items');
        list.id = 'cart-items';
        if (names.length === 0) {
            const empty = el('li', 'cart-empty');
            empty.append(el('span', 'cart-empty-icon', '🛒'), el('p', '', 'Your cart is empty'),
                el('small', '', 'Add some items from the Poke Mart.'));
            list.appendChild(empty);
        }
        names.forEach(item => {
            const listing = marketListings.find(l => l.name === item);
            const cost = listing ? listing.cost : 0;
            const row = el('li', 'cart-item');

            const info = el('div', 'cart-item-info');
            info.append(el('span', 'cart-item-name', item), el('span', 'cart-item-unit', `${cost} coins each`));

            const qty = el('div', 'cart-qty');
            const minus = el('button', 'cart-qty-btn', '−');
            const num = el('span', 'cart-qty-num', String(shoppingCart[item]));
            const plus = el('button', 'cart-qty-btn', '+');
            minus.type = plus.type = 'button';
            minus.setAttribute('aria-label', `Decrease ${item}`);
            plus.setAttribute('aria-label', `Increase ${item}`);
            minus.addEventListener('click', () => {
                shoppingCart[item] -= 1;
                if (shoppingCart[item] <= 0) delete shoppingCart[item];
                renderCart();
            });
            plus.addEventListener('click', () => { shoppingCart[item] += 1; renderCart(); });
            qty.append(minus, num, plus);

            const line = el('span', 'cart-item-line', `${shoppingCart[item] * cost}`);
            const remove = el('button', 'cart-remove', '×');
            remove.type = 'button';
            remove.setAttribute('aria-label', `Remove ${item}`);
            remove.addEventListener('click', () => { delete shoppingCart[item]; renderCart(); });

            row.append(info, qty, line, remove);
            list.appendChild(row);
        });
        cart.appendChild(list);

        const footer = el('div', 'cart-footer');
        const total = el('p', 'cart-total');
        total.id = 'cart-total';
        total.append(el('span', '', 'Total'), el('strong', '', `${cartTotalCost()} coins`));
        footer.appendChild(total);

        const actions = el('div', 'cart-actions');
        const keep = el('button', 'poke-mart-button poke-mart-button--ghost', 'Keep Shopping');
        keep.type = 'button';
        keep.addEventListener('click', closeCart);
        const checkout = el('button', 'poke-mart-button', 'Checkout');
        checkout.id = 'checkout-button';
        checkout.type = 'button';
        checkout.disabled = names.length === 0;
        checkout.addEventListener('click', function () {
            if (names.length === 0) return;
            const summary = names.map(item => `${shoppingCart[item]} ${item}`).join(', ');
            alert(`You have purchased ${summary} for a total of ${cartTotalCost()} coins.`);
            shoppingCart = {};
            closeCart();
        });
        actions.append(keep, checkout);
        footer.appendChild(actions);
        cart.appendChild(footer);
    }

    viewCartButton.addEventListener('click', function () {
        closeCart();
        const mask = document.createElement('div');
        mask.id = 'item-listing-window-mask';
        mask.addEventListener('click', closeCart);
        document.body.appendChild(mask);
        renderCart();
    });

    function setMartOpen(open) {
        let confirmed = true;

        let confirmCart = true;
        try { confirmCart = JSON.parse(localStorage.getItem('pp-settings') || '{}').confirmCart !== false; } catch (e) {}

        if (confirmCart && Object.keys(shoppingCart).length > 0 && !open) {
            confirmed = confirm('Are you sure you want to close the item listing? Your cart will be cleared.');
        };

        if (confirmed) {
            defaultContent.hidden = open;
            martContent.hidden = !open;
            pokeMartButton.setAttribute('aria-expanded', String(open));

            if (open) {
                closeButton.focus();
            } else {
                pokeMartButton.focus();
            }

            shoppingCart = {};
        }


    }

    pokeMartButton.addEventListener('click', function () {
        setMartOpen(true);
    });

    if (location.hash === '#shop') {
        setMartOpen(true);
    }

    closeButton.addEventListener('click', function () {
        setMartOpen(false);
    });



    martContent.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            setMartOpen(false);
        }
    });
})();

const itemListings = document.getElementById('item-listings');

class MarketListing {
    constructor(name, sprite, description, cost, expanded) {
        this.name = name;
        this.sprite = sprite;
        this.description = description;
        this.cost = cost;
        this.expanded = expanded;
    }

    render() {
        const itemElement = document.createElement('div');
        itemElement.classList.add('item-listing');

        const nameElement = document.createElement('p');
        nameElement.classList.add('item-listing-name');
        nameElement.textContent = this.name;
        itemElement.appendChild(nameElement);

        const spriteElement = document.createElement('img');
        spriteElement.classList.add('item-listing-preview');
        spriteElement.src = this.sprite;
        spriteElement.alt = this.name;
        itemElement.appendChild(spriteElement);

        itemElement.addEventListener('click', () => {
            this.expand(this.expanded);
        });

        return itemElement;
    }

    expand(expanded) {
        // Implement the logic to expand the listing and show more details
        if (!expanded) {

            const mask = document.createElement('div');
            mask.id = 'item-listing-window-mask';
            mask.addEventListener('click', () => {
                this.expand(true);
            });
            document.body.appendChild(mask);


            const descriptionWindow = document.createElement('div');
            descriptionWindow.id = 'item-listing-description-window';

            const itemName = document.createElement('h2');
            itemName.textContent = this.name;
            descriptionWindow.appendChild(itemName);

            const itemImage = document.createElement('img');
            itemImage.src = this.sprite;
            itemImage.alt = this.name;
            itemImage.classList.add('item-listing-image');
            descriptionWindow.appendChild(itemImage);

            const descriptionElement = document.createElement('p');
            descriptionElement.classList.add('item-listing-description');
            descriptionElement.textContent = this.description;
            descriptionWindow.appendChild(descriptionElement);

            const costElement = document.createElement('p');
            costElement.classList.add('item-listing-cost');
            costElement.textContent = `Cost: ${this.cost} coins`;
            descriptionWindow.appendChild(costElement);

            const quantityElement = document.createElement('input');
            quantityElement.type = 'number';
            quantityElement.min = '1';
            quantityElement.value = '1';
            quantityElement.classList.add('poke-mart-quantity');
            descriptionWindow.appendChild(quantityElement);

            const addToCartButton = document.createElement('button');
            addToCartButton.classList.add('poke-mart-button');
            addToCartButton.textContent = 'Add to Cart';
            addToCartButton.addEventListener('click', () => {
                this.cart(this.name, parseInt(quantityElement.value));
            });
            descriptionWindow.appendChild(addToCartButton);

            const closeButton = document.createElement('button');
            closeButton.classList.add('poke-mart-button');
            closeButton.textContent = 'Close';
            closeButton.addEventListener('click', () => {
                this.expand(true);
            });
            descriptionWindow.appendChild(closeButton);


            document.body.appendChild(descriptionWindow);
        } else {
            document.getElementById('item-listing-window-mask').remove();
            document.getElementById('item-listing-description-window').remove();
        }
    }

    cart(itemName, quantity) {
        // Implement the logic to add the item to the cart
        if (!shoppingCart[itemName]) {
            shoppingCart[itemName] = 0;
        }

        shoppingCart[itemName] += quantity;

        alert(`Added ${quantity} ${itemName}(s) to the cart. Total: ${shoppingCart[itemName]}`);
    }
}

let marketListings = [
    new MarketListing('Berry', '/img/item_Berry.png', 'A small, round fruit that can be used to heal Pokémon.', 50, false),
    new MarketListing('Potion', '/img/item_Potion.png', 'A medicine that restores a Pokémon\'s HP.', 100, false),
    new MarketListing('Moon Stone', '/img/item_MoonStone.png', 'A stone that can evolve certain Pokémon.', 200, false),
    new MarketListing('Fire Stone', '/img/item_FireStone.png', 'A stone that can evolve certain Pokémon.', 200, false),
    new MarketListing('Water Stone', '/img/item_WaterStone.png', 'A stone that can evolve certain Pokémon.', 200, false),
    new MarketListing('Thunder Stone', '/img/item_ThunderStone.png', 'A stone that can evolve certain Pokémon.', 200, false),
    new MarketListing('Old Amber', '/img/item_OldAmber.png', 'A rare fossil that can be revived into a Pokémon.', 500, false),
    new MarketListing('Fishing Rod', '/img/item_FishingRod.png', 'A rod used to catch water-type Pokémon.', 150, false),
    new MarketListing('Focus Sash', '/img/item_FocusSash.png', 'A sash that allows a Pokémon to survive a hit that would otherwise knock it out.', 300, false),
    new MarketListing('Poké Flute', '/img/item_PokeFlute.png', 'A flute that can wake up sleeping Pokémon.', 250, false),
    new MarketListing('Full Heal', '/img/item_FullHeal.png', 'A medicine that cures a Pokémon of all status conditions.', 100, false),
    new MarketListing('Silph Scope', '/img/item_SilphScope.png', 'A device that allows the player to see and identify ghost-type Pokémon.', 400, false),
    new MarketListing('Switch', '/img/item_Switch.png', 'A device that allows the player to switch between different Pokémon in their party.', 200, false),
    new MarketListing('HM01 Cut', '/img/item_HM01Cut.png', 'A HM that allows Pokémon to cut down small trees.', 250, false),
    new MarketListing('HM02 Fly', '/img/item_HM02Fly.png', 'A HM that allows Pokémon to fly to previously visited locations.', 300, false),
    new MarketListing('HM03 Surf', '/img/item_HM03Surf.png', 'A HM that allows Pokémon to surf across bodies of water.', 350, false),
    new MarketListing('HM04 Dig', '/img/item_HM04Dig.png', 'A HM that allows Pokémon to dig through the ground.', 400, false),
];


marketListings.forEach(listing => {
    itemListings.appendChild(listing.render());
});

/* Town panel modal, opened from the icon on the map. */
(function () {
    const toggle = document.getElementById('town-toggle');
    const panel = document.getElementById('side-panel');
    if (!toggle || !panel) return;

    const desktop = window.matchMedia('(min-width: 769px)');

    // On desktop, anchor the bubble beside the home button and aim its tail at it.
    function positionBubble() {
        if (panel.hidden) return;
        if (!desktop.matches) {
            panel.style.removeProperty('--bubble-top');
            panel.style.removeProperty('--bubble-right');
            panel.style.removeProperty('--tail-y');
            return;
        }
        const t = toggle.getBoundingClientRect();
        const h = panel.offsetHeight;
        const margin = 12;
        const centerY = t.top + t.height / 2;
        const top = Math.max(margin, Math.min(centerY - h / 2, window.innerHeight - h - margin));
        const tail = Math.max(28, Math.min(centerY - top, h - 28));
        panel.style.setProperty('--bubble-top', top + 'px');
        panel.style.setProperty('--bubble-right', (window.innerWidth - t.left + 18) + 'px');
        panel.style.setProperty('--tail-y', tail + 'px');
    }

    window.addEventListener('resize', positionBubble);
    new ResizeObserver(positionBubble).observe(panel);

    function setOpen(open) {
        panel.hidden = !open;
        document.body.classList.toggle('town-open', open);
        positionBubble();
        toggle.setAttribute('aria-expanded', String(open));
        if (open) {
            const first = panel.querySelector('button:not([hidden])');
            if (first) first.focus();
        } else {
            toggle.focus();
        }
    }

    toggle.addEventListener('click', () => setOpen(panel.hidden));

    // Clicking the dimmed backdrop (the body's ::before) closes it.
    document.addEventListener('click', (event) => {
        if (!panel.hidden && event.target === document.body) setOpen(false);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !panel.hidden && !document.getElementById('item-listing-window-mask')) {
            setOpen(false);
        }
    });

    if (location.hash === '#shop') setOpen(true);
})();
