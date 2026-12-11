app.component('review-list', {
    props: {
        reviews: {
            type: Array,
            required: true
        }
    },

    template:
        `<div class="review-list">
            <h3>Reviews <span class="count">({{ reviews.length }})</span></h3>

            <p v-if="!reviews.length" class="no-reviews">No reviews yet. Use the form to write the first one.</p>

            <ul v-else>
                <li v-for="(review, index) in reviews" :key="index" class="review">
                    <div class="review-top">
                        <strong>{{ review.name }}</strong>
                        <span class="stars" :aria-label="review.rating + ' out of 5 stars'">{{ stars(review.rating) }}</span>
                    </div>
                    <p>"{{ review.review }}"</p>
                    <p class="recommend-tag" :class="review.recommend === 'yes' ? 'yes' : 'no'">
                        {{ review.recommend === 'yes' ? 'Recommends this product' : 'Does not recommend this product' }}
                    </p>
                </li>
            </ul>
        </div>`,

    methods: {
        stars(rating) {
            return '★'.repeat(rating) + '☆'.repeat(5 - rating);
        }
    }
});
