/*
    <cart-panel> component
    ======================
    Vue Mastery – Lesson 10: Communicating Events

    The cart data belongs to the ROOT app. This component only RECEIVES
    the data with props and SENDS events back to the parent:
    - "close"        => close the panel
    - "remove-item"  => payload: variant id (remove one bag)
    - "add-item"     => payload: variant id (add one more bag)

    In index.html:
        <cart-panel :items="cartItems" ... @remove-item="removeFromCart"></cart-panel>
*/

app.component('cart-panel', {
    props: {
        items: { type: Array, required: true },
        subtotal: { type: Number, required: true },
        shipping: { type: Number, required: true },
        isOpen: { type: Boolean, default: false }
    },

    emits: ['close', 'remove-item', 'add-item'],

    template:
        /*html*/
        `<div>
            <!-- dark background behind the panel (click to close) -->
            <div class="cart-overlay" :class="{ visible: isOpen }" @click="$emit('close')"></div>

            <aside class="cart-panel" :class="{ open: isOpen }" aria-label="Shopping cart">
                <div class="cart-header">
                    <h2>Your cart</h2>
                    <button type="button" class="icon-button" @click="$emit('close')" aria-label="Close cart">✕</button>
                </div>

                <!-- Lesson 4: v-if / v-else -->
                <p v-if="!items.length" class="cart-empty">Your cart is empty. Pick a product in the shop to get started.</p>

                <template v-else>
                    <ul class="cart-list">
                        <li v-for="item in items" :key="item.variantId" class="cart-item">
                            <img :src="item.image" :alt="item.name" width="56" height="70">
                            <div class="cart-item-info">
                                <strong>{{ item.name }}</strong>
                                <span>{{ item.flavor }} · \${{ item.price.toFixed(2) }}</span>
                            </div>
                            <div class="qty">
                                <button type="button" @click="$emit('remove-item', item.variantId)" aria-label="Remove one">−</button>
                                <span>{{ item.quantity }}</span>
                                <button type="button" @click="$emit('add-item', item.variantId)" aria-label="Add one">+</button>
                            </div>
                        </li>
                    </ul>

                    <dl class="cart-totals">
                        <dt>Subtotal</dt><dd>\${{ subtotal.toFixed(2) }}</dd>
                        <dt>Shipping</dt><dd>{{ shipping === 0 ? 'Free' : '$' + shipping.toFixed(2) }}</dd>
                        <dt class="total">Total</dt><dd class="total">\${{ total }}</dd>
                    </dl>
                    <p class="cart-note">This is a school demo: no real payment is made and no product is sold.</p>
                </template>
            </aside>
        </div>`,

    computed: {
        total() {
            return (this.subtotal + this.shipping).toFixed(2);
        }
    }
});
