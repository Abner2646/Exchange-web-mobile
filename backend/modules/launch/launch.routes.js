// Routes for the white-label sales landing (/launch): public waitlist capture + owner-only list.
const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../../middleware/authMiddleware');
const { isSuperAdmin } = require('../../middleware/adminMiddleware');
const { generalAuthLimiter } = require('../../middleware/rateLimiters');
const ctrl = require('./launch.controller');

/**
 * @openapi
 * /launch/lead:
 *   post:
 *     tags: [Launch (white-label sales)]
 *     summary: Join the white-label waitlist (public)
 *     security: []
 *     responses: { 201: { description: Lead capturado } }
 * /launch/leads:
 *   get:
 *     tags: [Launch (white-label sales)]
 *     summary: Listar leads de la waitlist (super admin)
 *     responses: { 200: { description: Leads } }
 */
router.post('/lead', generalAuthLimiter, ctrl.createLead);
router.get('/leads', authenticateToken, isSuperAdmin, ctrl.listLeads);

module.exports = router;
