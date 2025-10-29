const express = require('express');
const multer = require('multer');
const path = require('path');
const {
  createNews,
  getAllNews,
  getNewsById,
  deleteNews,
} = require('../Controller/newscontroller');

const router = express.Router();


const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); 
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); 
  },
});

const upload = multer({ storage });


router.post('/create', upload.single('image'), createNews);
router.get('/', getAllNews);
router.get('/:id', getNewsById);
router.delete('/:id', deleteNews);

module.exports = router;
