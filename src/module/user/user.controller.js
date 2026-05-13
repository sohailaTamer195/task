import { Router } from "express";
import { signup,updatedUser,deleteUser} from "./user.service.js";

const router = Router();


router.post('/signup', async (req, res) => {
let addedUser= await signup(req.body);
res.json(addedUser);

})

router.post('/login', async (req, res) => {
let loginData= await login(req.body);
res.json(loginData);

})


router.patch('/update-user', async (req, res) => {
let updatedUserData = await updatedUser(req.params.id, req.body);
res.json(updatedUserData);


})

router.delete('/delete-user', async (req, res) => {
let deletedUserData = await deleteUser(req.params.id);
res.json(deletedUserData);
})

export default router;