const { Client } = require('pg');

const commonPasswords = [
    'password',
    'postgres',
    'admin',
    '1234',
    'root',
    'pass',
    '' // Empty password
];

const dbName = 'smart_bookmark_app';
const user = 'postgres';
const host = 'localhost';
const port = 5432;

(async () => {
    console.log(`🔍 Attempting to find the correct password for user '${user}'...`);

    for (const password of commonPasswords) {
        const connectionString = `postgresql://${user}:${password}@${host}:${port}/${dbName}`;
        const maskedPass = password === '' ? '(empty)' : password;

        process.stdout.write(`Testing password: "${maskedPass}" ... `);

        const client = new Client({
            connectionString: connectionString,
            connectionTimeoutMillis: 2000 // Fail fast
        });

        try {
            await client.connect();
            console.log('✅ SUCCESS!');
            console.log(`\n🎉 The correct connection string is:\n${connectionString}`);
            console.log(`\nPlease update your server/.env file with this URL.`);
            await client.end();
            process.exit(0);
        } catch (err) {
            console.log('❌ Failed');
            await client.end();
        }
    }

    console.log('\n❌ Could not find the password among common defaults.');
    console.log('You may need to reset your PostgreSQL password manually.');
})();
