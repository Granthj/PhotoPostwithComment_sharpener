const express = require('express');
const router = express.Router();
const controller = require('../Controller/post');

router.get('/',controller.getPhoto);
router.post('/',controller.postPhoto);


module.exports = router;