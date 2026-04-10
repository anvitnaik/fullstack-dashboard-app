const express = require('express');
const router = express.Router();
const { getItems, getItem, createItem, updateItem, deleteItem } = require('../controllers/itemController');
const auth = require('../middleware/auth');

// all item routes are protected
router.get('/', auth, getItems);
router.get('/:id', auth, getItem);
router.post('/', auth, createItem);
router.put('/:id', auth, updateItem);
router.delete('/:id', auth, deleteItem);

module.exports = router;
