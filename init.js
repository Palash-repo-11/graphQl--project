const pool = require('./pool')

const { OPTIONS } = require('./config')


async function init() {
    try {
        await pool.connect(OPTIONS);

        await pool.query(`
            CREATE TABLE IF NOT EXISTS games (
                id VARCHAR PRIMARY KEY,
                title VARCHAR UNIQUE NOT NULL,
                platform JSON
            );
        `);

        await pool.query(`
            CREATE TABLE IF NOT EXISTS authors (
                id VARCHAR PRIMARY KEY,
                name VARCHAR NOT NULL,
                verified BOOLEAN
            );
        `);

        await pool.query(`
            CREATE TABLE IF NOT EXISTS reviews (
                id VARCHAR PRIMARY KEY,
                rating NUMERIC NOT NULL,
                content TEXT,
                author_id VARCHAR,
                game_id VARCHAR,
                FOREIGN KEY (author_id) REFERENCES authors(id),
                FOREIGN KEY (game_id) REFERENCES games(id)
            );
        `);

        console.log("Tables created successfully.");
    } catch (err) {
        console.error("Error initializing database:", err);
    } finally {
        await pool.close();
    }
}

init();