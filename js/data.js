/*
    data.js
    =======
    This file only contains the DATA of our application (no Vue code).
    Keeping the data in a separate file makes our main.js file shorter
    and easier to read (same idea as "data/data.js" in the vue.js-intro repo).

    Every product has:
    - general information (name, category, description, ...)
    - "details"  => an array of strings (used by the <product-details> component)
    - "variants" => an array of objects (one object per flavor)
                    each variant has its own color, image, price, and quantity

    NOTE: Forge Nutrition is a fictional brand and these products are
    invented for a school project.
*/

const products = [
    {
        id: 101,
        name: 'Whey Isolate',
        category: 'Whey protein',
        description: 'A smooth whey protein isolate that mixes easily with water or milk. Great after a workout or as a quick snack.',
        url: 'https://en.wikipedia.org/wiki/Whey_protein',
        onSale: true,
        details: [
            'Protein: 25 g per 30 g scoop',
            'Size: 900 g (30 servings)',
            'Sugar: less than 1 g',
            'Allergens: contains milk'
        ],
        variants: [
            { id: 1011, flavor: 'Chocolate', color: '#6b3f26', image: 'img/whey-chocolate.svg', price: 54.99, quantity: 24 },
            { id: 1012, flavor: 'Vanilla', color: '#f2d28b', image: 'img/whey-vanilla.svg', price: 54.99, quantity: 7 },
            { id: 1013, flavor: 'Strawberry', color: '#e8577a', image: 'img/whey-strawberry.svg', price: 56.99, quantity: 0 }
        ]
    },
    {
        id: 102,
        name: 'Collagen Peptides',
        category: 'Collagen',
        description: 'Hydrolyzed collagen powder that dissolves in hot or cold drinks: coffee, smoothies or plain water.',
        url: 'https://en.wikipedia.org/wiki/Collagen',
        onSale: false,
        details: [
            'Collagen: 10 g per scoop',
            'Size: 300 g (30 servings)',
            'Source: grass-fed bovine',
            'Added sugar: none'
        ],
        variants: [
            { id: 1021, flavor: 'Unflavored', color: '#e7e2d6', image: 'img/collagen-unflavored.svg', price: 34.99, quantity: 15 },
            { id: 1022, flavor: 'Lemon', color: '#f5d33d', image: 'img/collagen-lemon.svg', price: 36.99, quantity: 30 },
            { id: 1023, flavor: 'Berry', color: '#8e3fa8', image: 'img/collagen-berry.svg', price: 36.99, quantity: 4 }
        ]
    },
    {
        id: 103,
        name: 'Creatine Monohydrate',
        category: 'Creatine',
        description: 'Pure micronized creatine monohydrate, one of the most studied sports supplements.',
        url: 'https://en.wikipedia.org/wiki/Creatine',
        onSale: false,
        details: [
            'Creatine: 5 g per serving',
            'Size: 300 g (60 servings)',
            'Texture: micronized powder',
            'Diet: vegan friendly'
        ],
        variants: [
            { id: 1031, flavor: 'Unflavored', color: '#cbd5e1', image: 'img/creatine-unflavored.svg', price: 29.99, quantity: 0 },
            { id: 1032, flavor: 'Fruit Punch', color: '#e23b3b', image: 'img/creatine-fruitpunch.svg', price: 32.99, quantity: 9 },
            { id: 1033, flavor: 'Blue Raspberry', color: '#2f7ae5', image: 'img/creatine-blueraspberry.svg', price: 32.99, quantity: 18 }
        ]
    }
];

/*
    Sample reviews (invented for the demo).
    The key of each array is the product "id",
    so every product has its own list of reviews.
*/
const sampleReviews = {
    101: [
        { name: 'Sam', review: 'The chocolate flavor tastes like a milkshake and mixes with no lumps.', rating: 5, recommend: 'yes' }
    ],
    102: [
        { name: 'Léa', review: 'I put it in my morning coffee, no taste at all.', rating: 4, recommend: 'yes' }
    ],
    103: []
};

// Tips for the "Good to Know" section (rendered with v-for):
const nutritionTips = [
    { id: 1, icon: '🥗', title: 'Food first', text: 'Supplements complete a balanced diet, they don\'t replace real meals.' },
    { id: 2, icon: '💧', title: 'Stay hydrated', text: 'Drink water regularly during the day, especially when you train.' },
    { id: 3, icon: '🏷️', title: 'Read the label', text: 'Follow the serving size written on the product and check the allergens.' },
    { id: 4, icon: '👩‍⚕️', title: 'Ask a pro', text: 'Talk to a doctor or a dietitian before starting, especially if you take medication.' }
];
