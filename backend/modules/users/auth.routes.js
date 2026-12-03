// routes/auth.routes

const express = require('express');
const passport = require('passport');
const authController = require('./auth.controller');

const router = express.Router();

/**
 * @openapi
 * /auth/google:
 *   get:
 *     tags: [Auth (OAuth)]
 *     summary: Iniciar el login con Google (redirige a Google)
 *     security: []
 *     responses: { 302: { description: Redirect a Google OAuth } }
 * /auth/google/callback:
 *   get:
 *     tags: [Auth (OAuth)]
 *     summary: Callback de Google OAuth
 *     security: []
 *     responses: { 302: { description: Redirect post-login } }
 * /auth/logout:
 *   post:
 *     tags: [Auth (OAuth)]
 *     summary: Cerrar sesión
 *     security: []
 *     responses: { 200: { description: Sesión cerrada } }
 */
router.get('/google', (req, res, next) => {
  // Carry first-touch attribution (base64 JSON: referer/landing/utm captured by the
  // frontend at the REAL landing page) through the OAuth round-trip via `state`, so a
  // Google signup still attributes to its original source — not accounts.google.com.
  const state = req.query.ft ? String(req.query.ft).slice(0, 2048) : undefined;
  // prompt:'select_account' fuerza a Google a mostrar SIEMPRE el selector de cuenta en vez de
  // reusar silenciosamente la sesión activa de Google (si no, tras un logout el usuario vuelve
  // directo a su cuenta anterior sin poder elegir).
  passport.authenticate('google', { scope: ['profile', 'email'], prompt: 'select_account', state })(req, res, next);
});

router.get('/google/callback', (req, res, next) => {
  // Custom callback so a malformed/garbage `code` (fuzzers hammer this endpoint) yields a CLEAN
  // redirect to login — never a 500. The default middleware form's `failureRedirect` only covers
  // an auth *failure* (no user); a strategy *error* (invalid_grant on a bogus code) bypasses it
  // and surfaces as 500. Here both an error and a no-user redirect; only a real success proceeds
  // to issue the JWT. The happy path is unchanged (same session login + googleCallback).
  passport.authenticate('google', (err, user) => {
    const loginUrl = `${process.env.FRONTEND_URL || ''}/login?error=oauth`;
    if (err || !user) return res.redirect(loginUrl);
    req.logIn(user, (loginErr) => {
      if (loginErr) return res.redirect(loginUrl);
      return authController.googleCallback(req, res, next);
    });
  })(req, res, next);
});

router.post('/logout', authController.logout);

module.exports = router;