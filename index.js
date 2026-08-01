import express from "express";
import { graphqlHTTP } from "express-graphql";
import schemaRoot from "./data/schema.js";
import resolvers from "./data/resolvers.js";
import { connectToDatabase } from "./data/dbConnectors.js";

const PORT = 8080;

const app = express();

app.get("/", (req, res) => {
  res.send("GraphQL is great");
});

const root = resolvers;

app.use(
  "/graphql",
  graphqlHTTP({
    schema: schemaRoot,
    rootValue: root,
    graphiql: true,
  }),
);

connectToDatabase();

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
