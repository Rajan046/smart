const { Client } = require('pg');
const dotenv = require('dotenv');

dotenv.config();

console.log('Testing database connection...');
console.log('URL:', process.env.DATABASE_URL);

const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

(async () => {
    try {
        await client.connect();
        console.log('✅ Connection successful!');
        const res = await client.query('SELECT NOW()');
        console.log('Database time:', res.rows[0].now);
        await client.end();
    } catch (err) {
        console.error('❌ Connection failed:', err.message);
        console.log('\nTroubleshooting tips:');
        if (err.message.includes('password authentication failed')) {
            console.log('  - Your password for user "postgres" is incorrect.');
            console.log('  - Update DATABASE_URL in .env with the correct password.');
        } else if (err.message.includes('does not exist')) {
            console.log('  - The database "smart_bookmark_app" might not exist.');
            console.log('  - Create it using pgAdmin or "createdb smart_bookmark_app".');
        } else {
            console.log('  - Ensure PostgreSQL is running on port 5432.');
        }
    }
})();
