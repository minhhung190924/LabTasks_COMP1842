const app = Vue.createApp({
    data() {
        return {
            name: 'Nguyen Minh Hung',
            id: 'GCS220583',

            product: 'Sock',
            image: './assets/images/socks_green.jpg',
            inStock: true,
            details: ['50% cotton', '30% wool', '20% polyester'],//task
            variants: [
                {id: 2234, color: 'green'},
                {id: 2235, color: 'blue'},
            ], //task
            sizes: ['S', 'M', 'L', 'XL', 'XXL'] //challenge
        }
    }
})
