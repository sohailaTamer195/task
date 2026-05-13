import UserModel from '../../database/model/user.model.js';
import bcrypt from 'bcrypt';

export const signup=async (data) => {
let{name,email,passsword}=data;
const hashedPassword= await bcrypt.hash(passsword,8);
console.log(hashedPassword);

let existedUser= await UserModel.findOne({email})
if(existedUser){
    return {message: "User already exists"}
}
let addedUser= await UserModel.insertOne({name,email,password:hashedPassword})
console.log(addedUser);
if(addedUser){
    return {message: "User added successfully", data: addedUser}
}
else{
    return {message: "User not added"}
}
    }

 export const login= async (data) => {
let {email,password}=data;
let userData= await UserModel.findOne({email})
const isPasswordMatch= await bcrypt.compare(password,userData.password);
console.log(isPasswordMatch);
if(isPasswordMatch){
    return {message: "Login successful",
    data: {email,password}}
}else{
    return {message: "Invalid email or password"}
}
console.log(userData);
return {message: "Login successful",
data: {email,password}
}

    }
export const updatedUser=async (id,data) => {
let {name,email,password}=data;
let existedUser= await UserModel.findById(id);
if(!existedUser){
    return {message: "User not found"}
}
name? existedUser.name=name: null;
email? existedUser.email=email: null;
password? existedUser.password=password: null;
existedUser.save();
return {message: "User updated "}


}

 export const deleteUser= async (id) => {
let deletedUserData= await UserModel.findByIdAndDelete(id);
if(deletedUserData){
    return {message: "User deleted successfully", data: deletedUserData}
}
else{
    return {message: "User not found"}
}


 }