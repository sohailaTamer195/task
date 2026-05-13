import mongoose from "mongoose";
const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
        
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        min:4,
        max:20,
        required: true
    },
    
}, {timestamps: true}
)
export const UserModel = mongoose.model('user', userSchema)

export default UserModel;