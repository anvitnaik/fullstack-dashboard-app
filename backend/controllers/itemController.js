const Item = require('../models/Item');

const getItems = async (req, res) => {
    try {
        const items = await Item.findByUser(req.user.id);
        res.json(items);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

const getItem = async (req, res) => {
    try {
        const item = await Item.findById(req.params.id, req.user.id);
        if (!item) {
            return res.status(404).json({ message: 'Item not found' });
        }
        res.json(item);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

const createItem = async (req, res) => {
    try {
        const { title, description } = req.body;

        if (!title) {
            return res.status(400).json({ message: 'Title is required' });
        }

        const result = await Item.create(title, description || '', req.user.id);
        res.status(201).json({
            id: result.insertId,
            title,
            description: description || '',
            user_id: req.user.id
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

const updateItem = async (req, res) => {
    try {
        const { title, description } = req.body;

        if (!title) {
            return res.status(400).json({ message: 'Title is required' });
        }

        const item = await Item.findById(req.params.id, req.user.id);
        if (!item) {
            return res.status(404).json({ message: 'Item not found' });
        }

        await Item.update(req.params.id, title, description || '', req.user.id);
        res.json({ message: 'Item updated' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

const deleteItem = async (req, res) => {
    try {
        const item = await Item.findById(req.params.id, req.user.id);
        if (!item) {
            return res.status(404).json({ message: 'Item not found' });
        }

        await Item.delete(req.params.id, req.user.id);
        res.json({ message: 'Item deleted' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = { getItems, getItem, createItem, updateItem, deleteItem };
