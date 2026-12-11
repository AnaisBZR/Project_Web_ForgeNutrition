const app = Vue.createApp({
    data() {
        return {
            brand: 'Forge',

            premium: false,

            cart: [],

            menuOpen: false,
            cartOpen: false,
            toastMessage: '',   
            toastTimer: null,

            products: products,
            reviews: sampleReviews,
            nutritionTips: nutritionTips,
            selectedProductIndex: 0,

            navLinks: [
                { id: 1, text: 'Shop', href: '#shop' },
                { id: 2, text: 'Reviews', href: '#reviews' },
                { id: 3, text: 'Good to Know', href: '#tips' },
                { id: 4, text: 'About Us', href: '#about' }
            ],

            year: new Date().getFullYear()
        };
    }, 

    methods: {
        updateCart(variantId) {
            this.cart.push(variantId);
            const found = this.findVariant(variantId);
            this.showToast(found.product.name + ' (' + found.variant.flavor + ') added to your cart');
        },
        showToast(message) {
            this.toastMessage = message;
            clearTimeout(this.toastTimer);
            this.toastTimer = setTimeout(() => {
                this.toastMessage = '';
            }, 2500);
        },
        removeFromCart(variantId) {
            const index = this.cart.indexOf(variantId);
            if (index > -1) {
                this.cart.splice(index, 1);
            }
        },
        addOneMore(variantId) {
            this.cart.push(variantId);
        },
        selectProduct(index) {
            this.selectedProductIndex = index;
        },
        toggleMenu() {
            this.menuOpen = !this.menuOpen;
        },
        closeMenu() {
            this.menuOpen = false;
        },
        toggleCart() {
            this.cartOpen = !this.cartOpen;
            this.menuOpen = false;
        },
        addReview(review) {
            this.reviews[this.selectedProduct.id].push(review);
        },
        findVariant(variantId) {
            for (const product of this.products) {
                const variant = product.variants.find(v => v.id === variantId);
                if (variant) {
                    return { product, variant };
                }
            }
            return null;
        }
    }, 

    computed: {
        selectedProduct() {
            return this.products[this.selectedProductIndex];
        },
        selectedReviews() {
            return this.reviews[this.selectedProduct.id];
        },
        averageRating() {
            if (!this.selectedReviews.length) {
                return 0;
            }
            const sum = this.selectedReviews.reduce((total, review) => total + review.rating, 0);
            return sum / this.selectedReviews.length;
        },
        cartCount() {
            return this.cart.length;
        },

        cartItems() {
            const items = [];
            this.cart.forEach(variantId => {
                const existing = items.find(item => item.variantId === variantId);
                if (existing) {
                    existing.quantity++;
                } else {
                    const found = this.findVariant(variantId);
                    items.push({
                        variantId: variantId,
                        name: found.product.name,
                        flavor: found.variant.flavor,
                        image: found.variant.image,
                        price: found.product.onSale ? found.variant.price * 0.85 : found.variant.price,
                        quantity: 1
                    });
                }
            });
            return items;
        },
        cartSubtotal() {
            return this.cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
        },
        shippingCost() {
            if (this.premium || this.cartSubtotal >= 75 || this.cartCount === 0) {
                return 0;
            }
            return 7.99;
        }
    } 
}); 
