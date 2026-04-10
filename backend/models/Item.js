const db = require('../config/db');

const Item = {
    create: async (title, description, userId) => {
        const [result] = await db.execute(
            'INSERT INTO items (title, description, user_id) VALUES (?, ?, ?)',
            [title, description, userId]
        );
        return result;
    },

    findByUser: async (userId) => {
        const [rows] = await db.execute(
            'SELECT * FROM items WHERE user_id = ? ORDER BY created_at DESC',
            [userId]
        );
        return rows;
    },

    findById: async (id, userId) => {
        const [rows] = await db.execute(
            'SELECT * FROM items WHERE id = ? AND user_id = ?',
            [id, userId]
        );
        return rows[0];
    },

    update: async (id, title, description, userId) => {
        const [result] = await db.execute(
            'UPDATE items SET title = ?, description = ? WHERE id = ? AND user_id = ?',
            [title, description, id, userId]
        );
        return result;
    },

    delete: async (id, userId) => {
        const [result] = await db.execute(
            'DELETE FROM items WHERE id = ? AND user_id = ?',
            [id, userId]
        );
        return result;
    }
};

module.exports = Item;
