const express = require('express');
const router = express.Router();
const Inquiry = require('../models/Inquiry');
const authMiddleware = require('../middleware/authMiddleware');


//post api
router.post('/', async (req, res) => {
    try {
        const { name, email, phone, message } = req.body;
        const newInquiry = new Inquiry({
            name, email, phone, message
        });
        await newInquiry.save();
        res.status(201).json({
            success: true,
            message: 'Inquiry submitted successfully!',
            data: newInquiry
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to save inquiry',
            error: error.message
        });
    }
});
// GET API - Fetch all customer inquiries (Admin only)
router.get('/', authMiddleware, async (req, res) => {
    try {
        const inquiries = await Inquiry.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: inquiries.length,
            data: inquiries
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch inquiries.',
            error: error.message
        });
    }
});
module.exports = router;