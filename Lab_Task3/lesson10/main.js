const app = Vue.createApp({
    data() {
        return {
            name: 'Nguyen Minh Hung',
            id: 'GCS220583',

            cart: [],
            premium: true
        }
    },
    methods: {
        updateCart(id) {
            this.cart.push(id)
        }, //task
        removeCart(id) {
            const index = this.cart.indexOf(id)
            if (index >=0){
                this.cart.splice(index,1)
            }
        }//challenge
    }
})
