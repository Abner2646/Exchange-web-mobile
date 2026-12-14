// Sales-landing (/launch) lead capture. Public POST to join the waitlist + an owner-only list.
const { extractClientIp } = require('../users/signupIntel.service');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const OWNER_EMAIL = 'grgurichabner@gmail.com';

// POST /launch/lead — public. Best-effort: stores the lead + notifies the owner by email.
async function createLead(req, res) {
  try {
    const b = req.body || {};
    const email = String(b.email || '').trim().toLowerCase();
    if (!EMAIL_RE.test(email) || email.length > 200) {
      return res.status(400).json({ error: 'Email inválido' });
    }
    const { LaunchLead } = require('../../models');
    const cap = (v, n) => (typeof v === 'string' ? v.slice(0, n) : null);
    const lead = await LaunchLead.create({
      email,
      name: cap(b.name, 120),
      company: cap(b.company, 160),
      plan: cap(b.plan, 32),
      message: cap(b.message, 2000),
      locale: cap(b.locale, 8),
      source: cap(b.source, 32),
      ip: extractClientIp(req),
      userAgent: cap(req.headers && req.headers['user-agent'], 500),
      referer: cap(req.headers && (req.headers.referer || req.headers.referrer), 500),
    });

    // Notify the owner (best-effort — a mail failure must not fail the signup).
    try {
      const emailService = require('../../services/email.service.js');
      if (emailService.notificarNuevoLead) {
        await emailService.notificarNuevoLead(OWNER_EMAIL, lead);
      }
    } catch (e) { /* best-effort */ }

    return res.status(201).json({ message: 'ok', id: lead.id });
  } catch (e) {
    console.error('[launch] createLead failed: ' + e.message);
    // Don't leak internals; treat as success-ish so the UI shows the thank-you (lead may still
    // have been created). A hard 500 here would just scare off a genuine prospect.
    return res.status(201).json({ message: 'ok' });
  }
}

// GET /launch/leads — owner-only. The waitlist, newest first, for the admin panel.
async function listLeads(req, res) {
  try {
    const { LaunchLead } = require('../../models');
    const leads = await LaunchLead.findAll({ order: [['created_at', 'DESC']], limit: 1000 });
    return res.json({ leads, total: leads.length });
  } catch (e) {
    console.error('[launch] listLeads failed: ' + e.message);
    return res.status(500).json({ error: 'No se pudo listar' });
  }
}

module.exports = { createLead, listLeads };
