app.component('review-form', {
    props: {
        productName: { type: String, required: true }
    },

    emits: ['review-submitted'],

    template:
        `<form class="review-form" @submit.prevent="onSubmit" novalidate>
            <h3>Review {{ productName }}</h3>

            <!-- Lesson 4 + 5: show the validation errors -->
            <ul v-if="errors.length" class="form-errors" role="alert">
                <li v-for="error in errors" :key="error">{{ error }}</li>
            </ul>

            <label for="name">Name</label>
            <input id="name" v-model.trim="name" type="text" placeholder="Your first name">

            <label for="review">Review</label>
            <textarea id="review" v-model.trim="review" rows="3" placeholder="How was the taste? How does it mix?"></textarea>

            <label for="rating">Rating</label>
            <select id="rating" v-model.number="rating">
                <option disabled value="">Choose a rating</option>
                <option>5</option>
                <option>4</option>
                <option>3</option>
                <option>2</option>
                <option>1</option>
            </select>

            <!-- Lesson 11 challenge: "Would you recommend this product?" -->
            <fieldset class="recommend">
                <legend>Would you recommend this product?</legend>
                <label><input type="radio" value="yes" v-model="recommend"> Yes</label>
                <label><input type="radio" value="no" v-model="recommend"> No</label>
            </fieldset>

            <button type="submit" class="button button-primary">Post review</button>

            <p v-if="thanks" class="form-thanks">Review posted. Thank you!</p>
        </form>`,

    data() {
        return {
            name: '',
            review: '',
            rating: '',
            recommend: '',
            errors: [],
            thanks: false
        };
    },

    methods: {
        onSubmit() {
            this.errors = [];
            if (this.name === '') this.errors.push('Please enter your name.');
            if (this.review === '') this.errors.push('Please write a short review.');
            if (this.rating === '') this.errors.push('Please choose a rating.');
            if (this.recommend === '') this.errors.push('Please tell us if you recommend it.');

            if (this.errors.length) {
                this.thanks = false;
                return;
            }

            const productReview = {
                name: this.name,
                review: this.review,
                rating: this.rating,
                recommend: this.recommend
            };

            this.$emit('review-submitted', productReview);

            this.name = '';
            this.review = '';
            this.rating = '';
            this.recommend = '';
            this.thanks = true;
        }
    }
});
