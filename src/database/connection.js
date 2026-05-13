import mongoose from "mongoose";
import { env } from "../../config/env.service.js";


export const databaseConnection = () => {

mongoose.connect(env.MONGO_URL).then(() => {
console.log("Database connected successfully");




}).catch((err) => {
console.log( err);
})

}
