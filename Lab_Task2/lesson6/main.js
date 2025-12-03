const app = Vue.createApp({
    data() {
        return {
            name: 'Nguyen Minh Hung',
            id: 'GCS220583',

            cart: 0, //task
            product: 'Sock',
            image: './assets/images/socks_green.jpg',
            inStock: true,
            details: ['50% cotton', '30% wool', '20% polyester'],
            variants: [
                {id: 2234, color: 'green', image: './assets/images/socks_green.jpg'},//task
                {id: 2235, color: 'blue', image: './assets/images/socks_blue.jpg'},//task
            ]
        }
    },
        methods: {
            addToCart() {
                this.cart += 1
            }, //task
            updateImage(variantImage) {
                this.image = variantImage
            },//task
            decrementCart() {
                if (this.cart >=1){
                    this.cart -= 1
                }
            }//challenge
        }
})
