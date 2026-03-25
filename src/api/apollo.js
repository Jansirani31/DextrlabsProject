import {
    ApolloClient,
    ApolloLink,
    InMemoryCache,
    createHttpLink,
    from,
} from "@apollo/client";

// Env file would be required for this application to fetch data from the server
let serverUrl = process.env.NEXT_PUBLIC_SERVER_URL;

const httpLink = createHttpLink({
    uri: serverUrl,
});

const authLink = new ApolloLink((operation, forward) => {
    operation.setContext(({ headers = {} }) => ({
        headers: {
            ...headers,
            authorization: "",
        },
    }));

    return forward(operation);
});

const client = new ApolloClient({
    ssrMode: true,
    link: from([
        authLink,
        httpLink,
    ]),
    cache: new InMemoryCache(),
});

export default client;