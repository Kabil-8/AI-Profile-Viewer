const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const controller = require('../controllers/jobController');

router.post('/upload', upload.single('image'), controller.uploadImage);
router.get('/status/:id', controller.getStatus);
router.post('/remove-bg/:id', controller.removeBg);

module.exports = router;
