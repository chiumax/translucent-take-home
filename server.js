const { ApolloServer, gql } = require("apollo-server");
const fs = require("fs");

const typeDefs = gql`
  type Denial {
    id: ID!
    department: String!
    amount: Float!
    reason: String!
    date: String!
  }
  type DenialPage {
    items: [Denial!]!
    total: Int!
    hasMore: Boolean!
  }
  type Query {
    denials(offset: Int, limit: Int, department: String): DenialPage!
    departments: [String!]!
  }
`;

const denialsData = JSON.parse(fs.readFileSync("./data/denials.json"));

const resolvers = {
  Query: {
    denials: (_, { offset = 0, limit = 20, department }) => {
      let filtered = denialsData;
      if (department && department !== "All") {
        filtered = denialsData.filter((d) => d.department === department);
      }
      const items = filtered.slice(offset, offset + limit);
      console.log(
        `[${new Date().toISOString()}] Fetched denials offset=${offset} limit=${limit} dept=${department || "All"} → ${items.length}/${filtered.length}`,
      );
      return {
        items,
        total: filtered.length,
        hasMore: offset + limit < filtered.length,
      };
    },
    departments: () => {
      const unique = [...new Set(denialsData.map((d) => d.department))].sort();
      console.log(
        `[${new Date().toISOString()}] Fetched departments: ${unique.join(", ")}`,
      );
      return unique;
    },
  },
};

new ApolloServer({ typeDefs, resolvers })
  .listen({ port: 4000 })
  .then(({ url }) => {
    console.log(`🚀  Server ready at ${url}`);
  });
