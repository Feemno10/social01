const express = require('express');
const router = express.Router();
const { auth , role } =require('../middleware/auth');
const postCtrl = require('../controller/postctrl');

router.post('/', auth, postCtrl.createPost);
router.get('/me', auth, postCtrl.getMyPosts);
router.get('/all', auth, postCtrl.getAllPosts);
router.delete('/:id', auth, postCtrl.deletePost);

module.exports = router;
