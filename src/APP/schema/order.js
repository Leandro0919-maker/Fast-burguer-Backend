import mongoose from "mongoose";    

const orderSchema = new mongoose.Schema(
    {
        user: {
            type: String, // A MUDANÇA ESTÁ AQUI
            required: true,
        },
        products: [{
            id: {
                type: Number,
                required: true
            },
            name: {
                type: String,
                required: true
            },
            price: {
                type: Number,
                required: true
            },
            category: {
                type: String,
                required: true
            },
            url : {
                type: String,
                required: true
            },
            quantity: {
                type: Number,
                required: true
            }
        }],
        status: {
            type: String,
            required: true,
            default: 'Pedido realizado'
        },
    },
    {
        timestamps: true
    }
)

export default mongoose.model('Order', orderSchema);