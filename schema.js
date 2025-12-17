const pool = require('./pool')
const { GraphQLObjectType, GraphQLID, GraphQLString, GraphQLList, GraphQLBoolean, GraphQLInt, GraphQLSchema } = require('graphql')
const { GAMES, AUTHORS, REVIEWS } = require('./db')

const GameType = new GraphQLObjectType({
    name: 'Game',
    fields: () => ({
        id: { type: GraphQLID },
        title: { type: GraphQLString },
        platform: { type: new GraphQLList(GraphQLString) },
        reviews: {
            type: new GraphQLList(ReviewType),
            resolve: async (parent) => {
                const result = await REVIEWS.getReviewsByGameId(parent.id)
                return result
            }
        }
    })
})

const AuthorType = new GraphQLObjectType({
    name: 'Author',
    fields: () => ({
        id: { type: GraphQLID },
        name: { type: GraphQLString },
        verified: { type: GraphQLBoolean },
        reviews: {
            type: new GraphQLList(ReviewType),
            resolve: async (parent) => {
                const result = await REVIEWS.getReviewsByAuthorId(parent.id)
                return result
            }
        }
    })

})

const ReviewType = new GraphQLObjectType({
    name: 'Review',
    fields: () => ({
        id: { type: GraphQLID },
        rating: { type: GraphQLInt },
        content: { type: GraphQLString },
        author: {
            type: AuthorType,
            resolve: async (parent) => {
                let result = await AUTHORS.getAuthorByAuthorId(parent.author_id)
                return result
            }
        },
        game: {
            type: GameType,
            resolve: async (parent) => {
                let result = await GAMES.getGameByGameId(parent.game_id)
                return result
            }
        }
    })
})

const RootQuery = new GraphQLObjectType({
    name: 'RootQueryType',
    fields: () => ({
        games: {
            type: new GraphQLList(GameType),
            resolve: async () => {
                let result = await GAMES.allGames()
                return result
            }
        },
        authors: {
            type: new GraphQLList(AuthorType),
            resolve: async () => {
                const result = await AUTHORS.allAuthors()
                return result
            }
        },
        reviews: {
            type: new GraphQLList(ReviewType),
            resolve: async () => {
                const result = await REVIEWS.allReviews()
                return result
            }
        },
        game: {
            type: GameType,
            args: { id: { type: GraphQLID } },
            resolve: async (_, { id }) => {
                const result = await GAMES.getGameByGameId(id)
                return result
            }
        },
        author: {
            type: AuthorType,
            args: { id: { type: GraphQLID } },
            resolve: async (_, { id }) => {
                const result = await AUTHORS.getAuthorByAuthorId(id)
                return result
            }
        },
        review: {
            type: ReviewType,
            args: { id: { type: GraphQLID } },
            resolve: async (_, { id }) => {
                const result = await REVIEWS.getReviewByReviewId(id)
                return result
            }
        }
    })
})

const Mutation = new GraphQLObjectType({
    name: 'Mutation',
    fields: () => ({
        deleteGame: {
            type: new GraphQLList(GameType),
            args: { id: { type: GraphQLID } },
            resolve: async (_, { id }) => {
                await GAMES.deleteGameByGameId(id)
                const result = await GAMES.allGames()
                return result
            }
        }
    })
})

const schema = new GraphQLSchema({
    query: RootQuery,
    mutation:Mutation
})

module.exports = schema