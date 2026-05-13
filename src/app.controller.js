import express from "express";
import { databaseConnection } from "./database/connection.js";
import userRouter from "./module/user/user.controller.js";
import postRouter from "./module/post/post.controller.js";
import { env } from '../config/env.service.js';

export const bootstrap = () => {
const app = express();
databaseConnection();
app.use(express.json());
app.use('/user', userRouter);
app.use('/post', postRouter);
app.get('/check-health', (req, res) => {
res.json({"status": "ok", "message": "Server is healthy"}); 
})




app.listen(env.PORT, () => {
  console.log("server is running ");         

})


}