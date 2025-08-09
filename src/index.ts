import express from 'express';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@as-integrations/express5';
import bodyParser from 'body-parser';

// An Async function to initialize the server
// This function sets up the Apollo GraphQL server and the Express application
async function init() {
    const gqlServer = new ApolloServer({
        typeDefs: `
        type Query {
            hello: String
            say(name: String!): String
        }
    `,
        resolvers: {
            Query: {
                hello: () => 'Hello, World!',
                say: (_:any, {name}: {name:string}) => `Hello, ${name} ,How everthing is going!`
            }
        }
    });

    // Start graphQL server
    await gqlServer.start();

    const app = express();
    const PORT = Number(process.env.PORT) || 8000;

    app.get('/', (req, res) => {
        res.send('Hello, World!');
    });

    app.use("/graphql", bodyParser.json(), expressMiddleware(gqlServer))

    // Start the Express server
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
} 

init().catch((error) => {
    console.error('Error starting the server:', error);
});