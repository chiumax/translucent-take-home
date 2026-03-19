import { ApolloProvider, ApolloClient, InMemoryCache } from '@apollo/client';
import React from 'react';
import Dashboard from './pages/Dashboard';

const cache = new InMemoryCache({
  typePolicies: {
    Query: {
      fields: {
        denials: {
          keyArgs: ['department'],
          merge(existing, incoming) {
            if (!existing) return incoming;
            return {
              ...incoming,
              items: [...existing.items, ...incoming.items],
            };
          },
        },
      },
    },
  },
});

const client = new ApolloClient({ uri: 'http://localhost:4000/', cache });

export default function App() {
  return (
    <ApolloProvider client={client}>
      <Dashboard />
    </ApolloProvider>
  );
}
