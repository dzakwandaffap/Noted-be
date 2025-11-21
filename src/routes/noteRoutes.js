const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/auth');

const {
    createNote,
    updateNote,
    getNotes,
    deleteNote

} = require('../controllers/noteController');


router.post('/', verifyToken, createNote);
router.put('/:id', verifyToken, updateNote);
router.get('/', verifyToken, getNotes);
router.delete('/:id', verifyToken, deleteNote);


module.exports = router;