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

    viewCartButton.addEventListener('click', function () {
        // <div id="cart-contents" class="cart-contents" hidden>
        //   <h3>Shopping Cart</h3>
        //   <ul id="cart-items"></ul>
        //   <p id="cart-total">Total: $0</p>
        //   <button id="checkout-button" class="poke-mart-button" type="button">Checkout</button>
        // </div>

        const mask = document.createElement('div');
        mask.id = 'item-listing-window-mask';
        mask.addEventListener('click', () => {
            document.getElementById('cart-contents').remove();
            mask.remove();
        });
        document.body.appendChild(mask);

        let cartContents = document.createElement('div');
        cartContents.id = 'cart-contents';
        cartContents.classList.add('cart-contents');

        let cartTitle = document.createElement('h3');
        cartTitle.textContent = 'Shopping Cart';
        cartContents.appendChild(cartTitle);

        let cartItemsList = document.createElement('ul');
        cartItemsList.id = 'cart-items';
        Object.keys(shoppingCart).forEach(item => {
            let listItem = document.createElement('li');
            listItem.textContent = `${item}: ${shoppingCart[item]}`;
            cartItemsList.appendChild(listItem);
        });
        cartContents.appendChild(cartItemsList);

        let cartTotal = document.createElement('p');
        let totalCost = 0;
        Object.keys(shoppingCart).forEach(item => {
            const listing = marketListings.find(listing => listing.name === item);
            if (listing) {
                totalCost += shoppingCart[item] * listing.cost;
            }
        });
        cartTotal.id = 'cart-total';
        cartTotal.textContent = `Total Cost: ${totalCost} coins`;
        cartContents.appendChild(cartTotal);

        let checkoutButton = document.createElement('button');
        checkoutButton.id = 'checkout-button';
        checkoutButton.classList.add('poke-mart-button');
        checkoutButton.type = 'button';
        checkoutButton.textContent = 'Checkout';

        checkoutButton.addEventListener('click', function () {
            if (Object.keys(shoppingCart).length === 0) {
                alert('Your cart is empty. Please add items to your cart before checking out.');
                return;
            }

            Object.keys(shoppingCart).forEach(item => {
                // Process each item in the shopping cart
                marketListings.find(listing => {
                    if (listing.name === item) {
                        const quantity = shoppingCart[item];
                        alert(`You have purchased ${quantity} ${item}(s) for a total of ${quantity * listing.cost} coins.`);
                        document.getElementById('cart-contents').remove();
                        mask.remove();
                    }
                });
            });

            shoppingCart = {};
        });

        cartContents.appendChild(checkoutButton);

        document.body.appendChild(cartContents);
    });

    function setMartOpen(open) {
        let confirmed = true;

        if (Object.keys(shoppingCart).length > 0 && !open) {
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

        if (this.sprite) {
            const spriteElement = document.createElement('img');
            spriteElement.classList.add('item-listing-preview');
            spriteElement.src = this.sprite;
            spriteElement.alt = this.name;
            itemElement.appendChild(spriteElement);
        }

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

const marketItems = JSON.parse(itemListings.dataset.items);
const marketListings = marketItems.map(item =>
    new MarketListing(item.name, item.source, item.description, item.price, false)
);

marketListings.forEach(listing => {
    itemListings.appendChild(listing.render());
});