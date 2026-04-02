const express = require('express');
const router = express.Router();
const controller = require('../Controller/post');

router.get('/',controller.getComment);
router.post('/',controller.postComment);

module.exports = router;