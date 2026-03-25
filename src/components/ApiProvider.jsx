"use client";

import client from "@/api/apollo.js";
import {ApolloProvider} from "@apollo/client/react";

export default function ApiProvider({ children }) {
    return (
        <ApolloProvider client={client}>
            {children}
        </ApolloProvider>
    )
}