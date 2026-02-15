const passport = require('passport');
console.log("Loading Passport Config...");
console.log("GOOGLE_CLIENT_ID:", process.env.GOOGLE_CLIENT_ID ? process.env.GOOGLE_CLIENT_ID.substring(0, 10) + "..." : "MISSING");
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const pool = require('./db');

passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: "/auth/google/callback"
},
    async (accessToken, refreshToken, profile, done) => {
        console.log("Client ID loaded:", process.env.GOOGLE_CLIENT_ID ? process.env.GOOGLE_CLIENT_ID.substring(0, 5) + "..." : "UNDEFINED");
        const client = await pool.connect();
        try {
            const { sub, name, email, picture } = profile._json;

            // Check if user exists
            const userRes = await client.query('SELECT * FROM users WHERE google_id = $1', [sub]);

            if (userRes.rows.length > 0) {
                return done(null, userRes.rows[0]);
            } else {
                // Create new user
                const newUser = await client.query(
                    'INSERT INTO users (google_id, name, email, profile_picture) VALUES ($1, $2, $3, $4) RETURNING *',
                    [sub, name, email, picture]
                );
                return done(null, newUser.rows[0]);
            }
        } catch (err) {
            console.error(err);
            return done(err, null);
        } finally {
            client.release();
        }
    }
));

passport.serializeUser((user, done) => {
    done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
    const client = await pool.connect();
    try {
        const user = await client.query('SELECT * FROM users WHERE id = $1', [id]);
        done(null, user.rows[0]);
    } catch (err) {
        done(err, null);
    } finally {
        client.release();
    }
});
