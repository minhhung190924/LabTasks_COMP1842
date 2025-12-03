const app = Vue.createApp({
    data() {
        return {
            name: 'Nguyen Minh Hung',
            id: 'GCS220583',

            cart: 0, 
            product: 'Sock',
            brand: 'Vue Mastery',//task
            selectedVariant: 0,//task
            details: ['50% cotton', '30% wool', '20% polyester'],
            variants: [
                {id: 2234, color: 'green', image: './assets/images/socks_green.jpg', quantity: 50},//task
                {id: 2235, color: 'blue', image: './assets/images/socks_blue.jpg', quantity: 0},//task
            ],
            onSale: true, //challenge
        }
    },
    methods: {
        addToCart() {
            this.cart += 1
        }, 
        updateVariant(index) {
            this.selectedVariant = index
        }
    },
    computed: {
        title() {
            return this.brand + ' ' + this.product
        },//task
        image() {
            return this.variants[this.selectedVariant].image
        },//task
        inStock() {
            return this.variants[this.selectedVariant].quantity
        },//task
        sale(){
            if(this.onSale){
                return this.brand + ' ' + this.product + 'is on Sale'
            } //challenge
        }
    }
})
