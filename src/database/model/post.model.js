import mongoose from "mongoose";
const postSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
        
    },
    content: {
        type: String,
        required: true
    },
    UserId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true

    },
    
}, {timestamps: true}
)
export const PostModel = mongoose.model('post', postSchema)

export default PostModel;