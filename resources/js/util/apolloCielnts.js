import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client'
import fetch from 'cross-fetch';

export const fbiApiClient = new ApolloClient({
    link: new HttpLink({
        uri: 'https://fbi-api.dbc.dk/opac/graphql', fetch, headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer d8c7702711d1357a72d6ea19fb1a85fbef3a9600"
        }
    }),
    cache: new InMemoryCache(),
});

export default {};
