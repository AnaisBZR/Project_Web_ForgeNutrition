app.component('product-details', {
    props: {
        details: {
            type: Array,
            required: true
        }
    },
    template:
        `<div class="facts">
            <p class="facts-title">Supplement Facts</p>
            <dl>
                <div v-for="(detail, index) in details" :key="index" class="facts-row">
                    <dt>{{ label(detail) }}</dt>
                    <dd>{{ value(detail) }}</dd>
                </div>
            </dl>
        </div>`,
    methods: {
        label(detail) {
            return detail.includes(':') ? detail.split(':')[0] : detail;
        },
        value(detail) {
            return detail.includes(':') ? detail.split(':').slice(1).join(':').trim() : '';
        }
    }
});
