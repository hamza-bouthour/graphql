const express = require('express');
require('dotenv').config();

const { graphqlHTTP } = require('express-graphql');

const schema = require('./schema/schema');
const port = process.env.PORT || 5000;
const connectDB = require('./config/db');

const app = express();

connectDB();

app.use('/graphql',
  graphqlHTTP({
    schema: require('./schema/schema'),
    graphiql: process.env.ENV === 'DEV',
  })
);


app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});