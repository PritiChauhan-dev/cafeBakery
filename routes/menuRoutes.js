
const express = require('express');
const router = express.Router();

const MenuItem = require('../models/MenuItem');

// GET API - Fetch all available menu items
router.get('/', async (req, res) => {
    try {
        const menuItems = await MenuItem.find({
            isAvailable: true
        });

        res.status(200).json({
            success: true,
            count: menuItems.length,
            data: menuItems
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch menu items.',
            error: error.message
        });
    }
});

module.exports = router;
