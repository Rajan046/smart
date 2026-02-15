const router = require('express').Router();
const pool = require('../config/db');
const { isAuthenticated } = require('../middleware/authMiddleware');

// Get all bookmarks
router.get('/', isAuthenticated, async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM bookmarks WHERE user_id = $1 ORDER BY created_at DESC', [req.user.id]);
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Add a bookmark
router.post('/', isAuthenticated, async (req, res) => {
    const { title, url } = req.body;
    try {
        const result = await pool.query(
            'INSERT INTO bookmarks (user_id, title, url) VALUES ($1, $2, $3) RETURNING *',
            [req.user.id, title, url]
        );

        const newBookmark = result.rows[0];
        // Emit to user's room
        req.io.to(req.user.id).emit('bookmark_added', newBookmark);

        res.json(newBookmark);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Delete a bookmark
router.delete('/:id', isAuthenticated, async (req, res) => {
    try {
        const result = await pool.query('DELETE FROM bookmarks WHERE id = $1 AND user_id = $2 RETURNING id', [req.params.id, req.user.id]);

        if (result.rowCount > 0) {
            req.io.to(req.user.id).emit('bookmark_deleted', req.params.id);
            res.json({ message: 'Bookmark removed' });
        } else {
            res.status(404).json({ message: 'Bookmark not found' });
        }
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
