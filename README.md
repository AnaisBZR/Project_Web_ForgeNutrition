# Project_Web_ForgeNutrition
# Forge Nutrition 

A responsive website for a fictional dietary supplements store (whey, collagen, creatine), built with **HTML, CSS, JavaScript and Vue.js 3** (CDN + Options API).

The project follows the **Vue Mastery "Intro to Vue 3"** course and the class examples ([vue.js-basic-app](https://github.com/anmarjarjees/vue.js-basic-app), [vue.js-intro](https://github.com/anmarjarjees/vue.js-intro)). It covers **all 11 lessons**: lessons 1 to 9 are required, and lessons 10 and 11 are included as a bonus.

## Features
- Shop with 3 products (whey protein, collagen, creatine). Each one has 3 flavors with their own image, price and stock.
- Stock messages (in stock, almost sold out, out of stock), sale price, and a grayed-out image when a flavor is sold out
- Product "stage" that takes the color of the selected flavor, and a "Supplement Facts" panel like on real labels
- Average rating calculated from the reviews, and a small message after "Add to cart"
- Shopping cart in a slide-in panel with +/− buttons, subtotal, shipping and total
- "Forge Club" checkbox that gives free shipping (premium prop)
- Review form with validation and a review list for each product
- "Good to know" section rendered with `v-for`, plus a health disclaimer in the footer
- Responsive layout made with media queries only (no framework), with a hamburger menu on mobile

## How to run
No installation is needed. Open `index.html` in a browser, or use the **Live Server** extension in VS Code.
An internet connection is required because Vue is loaded from the CDN.

## Folder structure
```
index.html                     → page structure + root template (#app)
css/base.css                   → variables, reset, buttons, header, hero, shop tabs
css/product.css                → product stage, flavors, "Supplement Facts" panel
css/sections.css               → reviews, tips, about, footer
css/cart.css                   → toast message and cart panel
css/responsive.css             → media queries (600px, 900px, reduced motion, print)
js/data.js                     → products, sample reviews, tips (data only)
js/main.js                     → Vue.createApp() – root app (cart, menu, reviews)
js/components/
    ProductDisplay.js          → <product-display>  (lessons 3–10)
    ProductDetails.js          → <product-details>  (lesson 9)
    CartPanel.js               → <cart-panel>       (lesson 10)
    ReviewForm.js              → <review-form>      (lessons 10–11)
    ReviewList.js              → <review-list>      (lesson 11)
img/                           → SVG images (tubs, pouches, jars, logo, hero)
```

## Vue Mastery lessons → where to find them in the code
| # | Lesson | Where |
|---|--------|-------|
| 1 | Intro to Vue 3 | Vue CDN in `index.html`, `{{ brand }}` interpolation |
| 2 | Creating the Vue App | `js/main.js` (`Vue.createApp`, `data()`), `app.mount('#app')` at the end of `index.html` |
| 3 | Attribute Binding | `:src`, `:alt`, `:href`, `:disabled`, `:aria-expanded` |
| 4 | Conditional Rendering | `v-if / v-else-if / v-else` (stock), `v-show` (sale message), empty cart / no reviews |
| 5 | List Rendering | `v-for` + `:key` (nav links, tabs, variants, details, cart items, reviews, tips) |
| 6 | Event Handling | `@click` (add/remove, tabs, menu, cart), `@mouseover` (flavor colors) |
| 7 | Class & Style Binding | `:style="{ backgroundColor }"`, `:class="{ active, open, 'disabled-button', 'out-of-stock-img' }"` |
| 8 | Computed Properties | `title`, `image`, `inStock`, `price`, `shipping` (component); `cartItems`, `cartSubtotal`, `shippingCost`, `averageRating` (root) |
| 9 | Components & Props | `app.component(...)`, props `product`, `premium`, `cart`, `rating`, `reviewCount`, `details` with types and `required` |
| 10 | Communicating Events *(bonus)* | `$emit('add-to-cart')`, `'remove-from-cart'`, `'remove-item'`, `'add-item'`, `'close'` |
| 11 | Forms & v-model *(bonus)* | `review-form`: `v-model.trim`, `v-model.number`, radio buttons, `@submit.prevent`, validation; club checkbox |

## Testing tips (browser console)
```js
mountedApp.premium = true     
mountedApp.cart                
```

## Team n°3
| Name | Role |
|------|------|
| _Anais B_ | Team coordinator |
| _Clement_ | Member |
| _Eloan_ | Member |
| _Adam_ | Member |
| _André_ | Member |

## Credits
- Vue Mastery – [Intro to Vue 3](https://www.vuemastery.com/courses/intro-to-vue-3/intro-to-vue3)
- Class repositories by Anmar Jarjees
- [Vue.js documentation](https://vuejs.org/)
- Forge Nutrition is a fictional brand and its products are invented. This website gives no medical or nutrition advice. All images are original SVG illustrations, and the sample reviews are invented.
