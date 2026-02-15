const router = require('express').Router();
const passport = require('passport');

router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

router.get('/google/callback',
    passport.authenticate('google', { failureRedirect: '/login' }),
    (req, res) => {
        // Successful authentication
        res.redirect(process.env.CLIENT_URL || 'http://localhost:5173/dashboard');
    }
);

router.get('/logout', (req, res, next) => {
    req.logout((err) => {
        if (err) return next(err);
        res.redirect(process.env.CLIENT_URL || 'http://localhost:5173');
    });
});

router.get('/current_user', (req, res) => {
    res.send(req.user);
});

module.exports = router;
