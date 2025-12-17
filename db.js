const pool = require('./pool')

function toCamelCase(rows) {
    return rows.map((row) => {
        const replaced = {}

        for (let key in row) {
            const camelCase = key.replace(/([-_][a-z])/gi, ($1) =>
                $1.toUpperCase().replace('_', '')
            )
            replaced[camelCase] = row[key]
        }

        return replaced
    })
}


class GAMES {
    static async allGames() {
        let { rows } = await pool.query(`
            SELECT *
            FROM games ;
        `)
        return toCamelCase(rows)
    }
    static async getGameByGameId(game_id) {
        let { rows } = await pool.query(`
            SELECT *
            FROM games
            WHERE id=$1
        `, [game_id])
        return toCamelCase(rows)[0]
    }
    static async deleteGameByGameId(game_id){
        let {rows}=await pool.query(`
            DELETE FROM games 
            WHERE id=$1;
        `,[game_id])
    }
}

class AUTHORS {
    static async allAuthors() {
        let { rows } = await pool.query(`
            SELECT *
            FROM authors ;
        `, [])
        return toCamelCase(rows)
    }
    static async getAuthorByAuthorId(author_id) {
        let { rows } = await pool.query(`
            SELECT *
            FROM authors 
            WHERE id=$1;
        `, [author_id])
        return toCamelCase(rows)[0]
    }
}

class REVIEWS {
    static async allReviews() {
        let { rows } = await pool.query(`
            SELECT *
            FROM reviews;
        `, [])
        return toCamelCase(rows)
    }
    static async getReviewByReviewId(review_id) {
        let { rows } = await pool.query(`
            SELECT *
            FROM reviews 
            WHERE id=$1;
        `, [review_id])
        return toCamelCase(rows)[0]
    }
    static async getReviewsByGameId(game_id){
        let {rows}=await pool.query(`
            SELECT *
            FROM reviews
            WHERE game_id=$1
        `,[game_id])
        return rows
    }
    static async getReviewsByAuthorId(author_id){
        let {rows}=await pool.query(`
            SELECT *
            FROM reviews
            WHERE author_id=$1
        `,[author_id])
        return rows
    }
}

module.exports = {
    GAMES,
    AUTHORS,
    REVIEWS
}