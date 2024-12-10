import { gql } from '@apollo/client';

export const GET_MANIFESTATIONS_BY_ISBN = gql`
    query basicSearch($q: SearchQueryInput!, $offset: Int!, $limit: PaginationLimitScalar!) {
        search(q: $q) {
            works(offset: $offset, limit: $limit) {
                manifestations {
                    all {
                        identifiers {
                            value
                        }
                        materialTypes {
                            materialTypeSpecific {
                                code
                                display
                            }
                        }
                        titles {
                            main
                            full
                        }
                        creators {
                            display
                            __typename
                            roles {
                                functionCode
                                function {
                                    singular
                                }
                            }
                            ... on Person {
                                firstName
                                lastName
                                aliases {
                                    display
                                }
                            }
                        }
                        publisher
                        contributors {
                            display
                            __typename
                            roles {
                                functionCode
                                function {
                                    singular
                                }
                            }
                            ... on Person {
                                firstName
                                lastName
                                aliases {
                                    display
                                }
                            }
                        }
                        edition {
                            edition
                            publicationYear {
                                display
                            }
                        }
                        dateFirstEdition {
                            display
                        }
                        workYear {
                            year
                        }
                        access {
                            __typename
                            ... on AccessUrl {
                                url
                            }
                            ... on Ereol {
                                url
                            }
                        }
                    }
                }
            }
        }
    }
`;

export default {};
