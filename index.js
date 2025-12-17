const express = require('express')
const { graphqlHTTP } = require('express-graphql')
const pool = require('./pool')

const { PORT, OPTIONS } = require('./config')
const schema = require('./schema')

const app = express()
app.use('/graphql', graphqlHTTP({
    schema,
    graphiql: true
}))
app.get('/', (req, res) => {
    res.send('WELCOME TO GRAPHQL SERVER')
})

pool.connect(OPTIONS).then(() => {
    app.listen(PORT, () => {
        console.log(`SERVER STARTED IN PORT: ${PORT}`)
    })
})