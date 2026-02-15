const { Client } = require('pg');
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config();

const dbName = 'smart_bookmark_app';

async function createDatabase() {
    // Connect to 'postgres' database to create new db
    const client = new Client({
        user: 'postgres',
        password: process.env.DB_PASSWORD || 'Rajan@573', // fallback if .env fails
        host: 'localhost',
        port: 5432,
        database: 'postgres'
    });

    try {
        await client.connect();
        console.log('Connected to postgres database.');

        // Check if database exists
        const res = await client.query(`SELECT 1 FROM pg_database WHERE datname = '${dbName}'`);
        if (res.rows.length === 0) {
            console.log(`Creating database ${dbName}...`);
            await client.query(`CREATE DATABASE ${dbName}`);
            console.log('✅ Database created successfully.');
        } else {
            console.log(`ℹ️  Database ${dbName} already exists.`);
        }
    } catch (err) {
        console.error('❌ Error creating database:', err.message);
        process.exit(1);
    } finally {
        await client.end();
    }
}

async function runSchema() {
    // Connect to the target database
    const client = new Client({
        connectionString: process.env.DATABASE_URL
    });

    try {
        await client.connect();
        console.log(`Connected to ${dbName}. Running schema...`);

        const schemaPath = path.join(__dirname, 'database.sql');
        const schema = fs.readFileSync(schemaPath, 'utf8');

        await client.query(schema);
        console.log('✅ Schema applied successfully (Tables created).');
    } catch (err) {
        console.error('❌ Error applying schema:', err.message);
    } finally {
        await client.end();
    }
}

(async () => {
    await createDatabase();
    await runSchema();
})();
