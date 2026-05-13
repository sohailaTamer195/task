import { Router } from "express";

import{createPost,updatePost,deletePost}  from "./post.service.js";

const router = Router();

router.post('/create-post', async (req, res) => {
let createdPostData= await createPost(req.body);
res.json(createdPostData);

})

router.put('/update-post/:id', async (req, res) => {
let updatedPostData= await updatePost(req.params.id, req.body);
res.json(updatedPostData);
})


router.delete('/delete-post/:id', async (req, res) => {
let deletedPostData= await deletePost(req.params.id, req.params.userId);
res.json(deletedPostData);
})
export default router;