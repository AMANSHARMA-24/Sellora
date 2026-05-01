import mongoose from "mongoose"

const cartSchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        unique:true,
    },
    cartItems: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product"
            },
            quantity: {
                type: Number,
                required: true,
                default: 1
            },
            price: {
                type: Number,
                required: true,
            }
        }
    ],
    totalPrice: {
                type: Number,
                required: true,
                default: 0
            }
    

}, { timestamps: true })

const Cart = mongoose.model("Cart", cartSchema);

export default Cart;