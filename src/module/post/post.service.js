import{ PostModel } from '../../database/model/post.model.js';

export const createPost= async (data) => {
let {title,content,userId}=data;
let createdPost= await PostModel .insertOne({title,content,userId})
if(createdPost){
    return {message: "Post created successfully", data: createdPost}
}
else{
    return {message: "Post not created"}
}
}

export const updatePost= async (id,data) => {   
let {title,content,userId}=data;
let existedPost= await PostModel.findById(id);
if(!existedPost){
    return {message: "Post not found"}
}   
title? existedPost.title=title: null;
content? existedPost.content=content: null;
existedPost.save();
return {message: "Post updated successfully", data: existedPost}

}

export const deletePost= async (id,userId) => {
let deletedPostData= await PostModel.findById(id);
if(!deletedPostData){
    return {message: "Post not found"}
}
if(deletedPostData.userId== userId){
    let deletedPost= await PostModel.findByIdAndDelete(id);
    return {message: "Post deleted successfully", data: deletedPost}
}
return {message: "You are not authorized to delete this post"}
    

}