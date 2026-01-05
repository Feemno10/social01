const express = require('express');
const router = express.Router();
const { auth , role } =require('../middleware/auth');
const ctrl = require('../controller/userctrl');
const upload = require('../middleware/upload');

router.get('/list' , auth , role("admin") , ctrl.list);

router.put('updateuser/:id' , auth , role("admin" , ctrl.updateuser));
router.put('/upload/:id' , auth ,upload.single("image"),ctrl.upload);

router.patch('/:id/role' , auth , role("admin") , ctrl.setRole);
router.delete('/:id' , auth , role("admin") , ctrl.remove);

module.exports = router;