app.component('product-display', {
    props: {
        product: {
            type: Object,
            required: true
        },
        premium: {
            type: Boolean,
            required: true
        },
        cart: {
            type: Array,
            default: () => []
        },
        rating: {
            type: Number,
            default: 0
        },
        reviewCount: {
            type: Number,
            default: 0
        }
    },

    emits: ['add-to-cart', 'remove-from-cart'],

    template:
        `<article class="product-display">
            <!--
                Lesson 7: style binding with a CSS variable.
                The background of the "stage" takes the color of the selected flavor.
            -->
            <div class="stage" :class="{ 'out-of-stock-img': !inStock }" :style="{ '--tint': variant.color }">
                <!-- Lesson 3: attribute binding -->
                <img :src="image" :alt="altText" width="400" height="400">

                <!-- Lesson 4: v-if on a combined condition -->
                <span v-if="product.onSale && inStock" class="badge badge-sale">15% off this week</span>
                <span v-if="!inStock" class="badge badge-out">Sold out</span>
            </div>

            <div class="product-info">
                <p class="product-category">{{ product.category }}</p>

                <!-- Lesson 8: computed property used like a normal property -->
                <h3 class="product-title">{{ title }}</h3>

                <a href="#reviews" class="rating-line">
                    <span class="stars" aria-hidden="true">{{ ratingStars }}</span>
                    <span v-if="reviewCount">{{ rating.toFixed(1) }} · {{ reviewCount }} review{{ reviewCount > 1 ? 's' : '' }}</span>
                    <span v-else>No reviews yet</span>
                </a>

                <p class="price">
                    <span v-if="product.onSale" class="new-price">\${{ price }}</span>
                    <span :class="{ 'old-price': product.onSale }">\${{ variant.price.toFixed(2) }}</span>
                </p>

                <p class="description">{{ product.description }}</p>

                <!-- Lesson 5 + 6 + 7: the flavors -->
                <div class="flavors">
                    <p class="flavors-label">Flavor: <strong>{{ variant.flavor }}</strong></p>
                    <div class="variants">
                        <!--
                            Lesson 5: v-for (with the index)
                            Lesson 6: @mouseover AND @click (click is needed on touch screens)
                            Lesson 7: :style binding (background color) + :class binding (active)
                        -->
                        <button
                            v-for="(v, index) in product.variants"
                            :key="v.id"
                            type="button"
                            class="flavor-option"
                            :class="{ active: index === selectedVariant, empty: v.quantity === 0 }"
                            :aria-pressed="index === selectedVariant"
                            @mouseover="updateVariant(index)"
                            @click="updateVariant(index)">
                            <span class="swatch" :style="{ backgroundColor: v.color }"></span>
                            <span class="flavor-name">{{ v.flavor }}</span>
                        </button>
                    </div>
                </div>

                <!-- Lesson 4: v-if / v-else-if / v-else -->
                <p v-if="inventory > 10" class="stock stock-in">In stock, ships within 24 h</p>
                <p v-else-if="inventory <= 10 && inventory > 0" class="stock stock-low">
                    Almost sold out: only {{ inventory }} left
                </p>
                <p v-else class="stock stock-out">Out of stock, try another flavor</p>

                <div class="buttons">
                    <!-- Lesson 6 + 7: event + disabled attribute + class binding -->
                    <button
                        type="button"
                        class="button button-primary"
                        :class="{ 'disabled-button': !inStock }"
                        :disabled="!inStock"
                        @click="addToCart">
                        Add to cart
                    </button>
                    <button
                        type="button"
                        class="button button-outline"
                        :class="{ 'disabled-button': quantityInCart === 0 }"
                        :disabled="quantityInCart === 0"
                        @click="removeFromCart">
                        Remove one
                    </button>
                </div>

                <!-- Lesson 4: v-show only toggles the CSS display property -->
                <p v-show="quantityInCart > 0" class="in-cart">
                    {{ quantityInCart }} × {{ variant.flavor }} in your cart
                </p>

                <p class="shipping">Shipping: {{ shipping }}</p>

                <!-- Lesson 9: a component inside another component, with a prop -->
                <product-details :details="product.details"></product-details>

                <p class="learn-more">
                    Learn more about
                    <a :href="product.url" target="_blank" rel="noopener noreferrer">{{ product.category.toLowerCase() }} on Wikipedia</a>
                </p>
            </div>
        </article>`,

    data() {
        return {
            brand: 'Forge',
            selectedVariant: 0
        };
    },

    methods: {
        addToCart() {
            this.$emit('add-to-cart', this.variant.id);
        },
        removeFromCart() {
            this.$emit('remove-from-cart', this.variant.id);
        },
        updateVariant(index) {
            this.selectedVariant = index;
        }
    },

    computed: {
        variant() {
            return this.product.variants[this.selectedVariant];
        },
        title() {
            return this.brand + ' ' + this.product.name;
        },
        image() {
            return this.variant.image;
        },
        altText() {
            return this.brand + ' ' + this.product.name + ', ' + this.variant.flavor + ' flavor';
        },
        inventory() {
            return this.variant.quantity;
        },
        inStock() {
            return this.variant.quantity > 0;
        },
        price() {
            const price = this.product.onSale ? this.variant.price * 0.85 : this.variant.price;
            return price.toFixed(2);
        },
        ratingStars() {
            const full = Math.round(this.rating);
            return '★'.repeat(full) + '☆'.repeat(5 - full);
        },
        shipping() {
            if (this.premium) {
                return 'free for club members';
            }
            return '$7.99, or free on orders over $75';
        },
        quantityInCart() {
            return this.cart.filter(id => id === this.variant.id).length;
        }
    }
});
