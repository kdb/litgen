
import {submitCitation, getCitationType } from './utils'

describe('bookType', () => {
    const citationType = getCitationType('bog')

    // Alle obligatoriske felter udfyldt
    it('renders simple case', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
                }],
            },
            SECTION_VERSION__edition_release: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '{udgave}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}). <i>{titel}</i> ({udgave}. udg.). {forlag}.')
    })

    it('handles 1st edition', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
                }],
            },
            SECTION_VERSION__edition_release: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '1'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }
        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}). <i>{titel}</i>. {forlag}.')
    })

    // Alle obligatoriske felter + undertitel.
    it('renders with subtitle', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
                }],
            },
            SECTION_VERSION__edition_release: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '{udgave}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }
        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}). <i>{titel}: {undertitel}</i> ({udgave}. udg.). {forlag}.')
    })

    // Alle oligatoriske felter og 1 forfatter.
    // (covered by 'renders simple case')

    // Alle obligatoriske felter udfyldt og 2-7 forfattere.
    it('handles multiple authors', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                fields: [
                    {
                        FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                        FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn2}',
                        FIELD_AUTHOR_FIRST_NAME: '{forfatter initials2}',
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn3}',
                        FIELD_AUTHOR_FIRST_NAME: '{forfatter initials3}',
                    }
                ],
            },
            SECTION_VERSION__edition_release: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '{udgave}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }
        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}., {forfatter efternavn2}, {forfatter initials2}. & {forfatter efternavn3}, {forfatter initials3}. ({år}). <i>{titel}: {undertitel}</i> ({udgave}. udg.). {forlag}.')
    })

    // Alle obligatoriske felter udfyldt og  >8 forfattere.
    // 8 used to be the max, but now it's 20.
    it('handles multiple authors >7', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                fields: [
                    {
                        FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                        FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn2}',
                        FIELD_AUTHOR_FIRST_NAME: '{forfatter initials2}',
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn3}',
                        FIELD_AUTHOR_FIRST_NAME: '{forfatter initials3}',
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn4}',
                        FIELD_AUTHOR_FIRST_NAME: '{forfatter initials4}',
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn5}',
                        FIELD_AUTHOR_FIRST_NAME: '{forfatter initials5}',
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn6}',
                        FIELD_AUTHOR_FIRST_NAME: '{forfatter initials6}',
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn7}',
                        FIELD_AUTHOR_FIRST_NAME: '{forfatter initials7}',
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn8}',
                        FIELD_AUTHOR_FIRST_NAME: '{forfatter initials8}',
                    },
                    {
                        FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn9}',
                        FIELD_AUTHOR_FIRST_NAME: '{forfatter initials9}',
                    }
                ],
            },
            SECTION_VERSION__edition_release: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '{udgave}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }
        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}., {forfatter efternavn2}, {forfatter initials2}., {forfatter efternavn3}, {forfatter initials3}., {forfatter efternavn4}, {forfatter initials4}., {forfatter efternavn5}, {forfatter initials5}., {forfatter efternavn6}, {forfatter initials6}., {forfatter efternavn7}, {forfatter initials7}., {forfatter efternavn8}, {forfatter initials8}. & {forfatter efternavn9}, {forfatter initials9}. ({år}). <i>{titel}: {undertitel}</i> ({udgave}. udg.). {forlag}.')
    })

    it('handles 20 authors', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                fields: [],
            },
            SECTION_VERSION__edition_release: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '{udgave}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }

        for (let i = 1; i < 21; i++) {
            data.SECTION_AUTHOR__all_true.fields.push({
                FIELD_AUTHOR_LAST_NAME: '{fe' + i + '}',
                FIELD_AUTHOR_FIRST_NAME: '{fi' + i + '}',
            })
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{fe1}, {fi1}., {fe2}, {fi2}., {fe3}, {fi3}., {fe4}, {fi4}., {fe5}, {fi5}., {fe6}, {fi6}., {fe7}, {fi7}., {fe8}, {fi8}., {fe9}, {fi9}., {fe10}, {fi10}., {fe11}, {fi11}., {fe12}, {fi12}., {fe13}, {fi13}., {fe14}, {fi14}., {fe15}, {fi15}., {fe16}, {fi16}., {fe17}, {fi17}., {fe18}, {fi18}., {fe19}, {fi19}. & {fe20}, {fi20}. ({år}). <i>{titel}: {undertitel}</i> ({udgave}. udg.). {forlag}.')
    })

    it('handles 21 authors', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                fields: [],
            },
            SECTION_VERSION__edition_release: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '{udgave}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }

        for (let i = 1; i < 22; i++) {
            data.SECTION_AUTHOR__all_true.fields.push({
                FIELD_AUTHOR_LAST_NAME: '{fe' + i + '}',
                FIELD_AUTHOR_FIRST_NAME: '{fi' + i + '}',
            })
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{fe1}, {fi1}., {fe2}, {fi2}., {fe3}, {fi3}., {fe4}, {fi4}., {fe5}, {fi5}., {fe6}, {fi6}., {fe7}, {fi7}., {fe8}, {fi8}., {fe9}, {fi9}., {fe10}, {fi10}., {fe11}, {fi11}., {fe12}, {fi12}., {fe13}, {fi13}., {fe14}, {fi14}., {fe15}, {fi15}., {fe16}, {fi16}., {fe17}, {fi17}., {fe18}, {fi18}., {fe19}, {fi19}., . . . {fe21}, {fi21}. ({år}). <i>{titel}: {undertitel}</i> ({udgave}. udg.). {forlag}.')
    })


    it('handles >20 authors', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                fields: [],
            },
            SECTION_VERSION__edition_release: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '{udgave}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }

        for (let i = 1; i < 24; i++) {
            data.SECTION_AUTHOR__all_true.fields.push({
                FIELD_AUTHOR_LAST_NAME: '{fe' + i + '}',
                FIELD_AUTHOR_FIRST_NAME: '{fi' + i + '}',
            })
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{fe1}, {fi1}., {fe2}, {fi2}., {fe3}, {fi3}., {fe4}, {fi4}., {fe5}, {fi5}., {fe6}, {fi6}., {fe7}, {fi7}., {fe8}, {fi8}., {fe9}, {fi9}., {fe10}, {fi10}., {fe11}, {fi11}., {fe12}, {fi12}., {fe13}, {fi13}., {fe14}, {fi14}., {fe15}, {fi15}., {fe16}, {fi16}., {fe17}, {fi17}., {fe18}, {fi18}., {fe19}, {fi19}., . . . {fe23}, {fi23}. ({år}). <i>{titel}: {undertitel}</i> ({udgave}. udg.). {forlag}.')
    })

    // Ukendt forfatter eller red.
    it('renders with unknkown author', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                // These shouldn't be rendered.
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
                }],
                checkboxes: {
                    FIELD_AUTHOR_UNKNOWN: true
                }
            },
            SECTION_VERSION__edition_release: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '{udgave}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('<i>{titel}</i>. ({år}). ({udgave}. udg.). {forlag}.')
    })


    // Anonym forfatter
    it('renders with anonymous author', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                checkboxes: {
                    FIELD_AUTHOR_ANONYMOUS: true
                }
            },
            SECTION_VERSION__edition_release: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '{udgave}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }
        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('Anonym. ({år}). <i>{titel}: {undertitel}</i> ({udgave}. udg.). {forlag}.')
    })


    // Kun redaktør
    it('renders with only editors', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                checkboxes: {
                    FIELD_AUTHOR_EDITOR: true
                }
            },
            SECTION_EDITOR: {
                fields: [{
                    FIELD_EDITOR_LAST_NAME: '{redaktør efternavn}',
                    FIELD_EDITOR_FIRST_NAME: '{redaktør initials}',
                }],
            },
            SECTION_VERSION__edition_release: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '{udgave}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }
        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{redaktør efternavn}, {redaktør initials}. (Red.). ({år}). <i>{titel}: {undertitel}</i> ({udgave}. udg.). {forlag}.')
    })

    // Flere redaktører
    it('renders with multiple editors', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                checkboxes: {
                    FIELD_AUTHOR_EDITOR: true
                }
            },
            SECTION_EDITOR: {
                fields: [
                    {
                        FIELD_EDITOR_LAST_NAME: '{redaktør efternavn}',
                        FIELD_EDITOR_FIRST_NAME: '{redaktør initials}',
                    },
                    {
                        FIELD_EDITOR_LAST_NAME: '{redaktør efternavn2}',
                        FIELD_EDITOR_FIRST_NAME: '{redaktør initials2}',
                    }],
            },
            SECTION_VERSION__edition_release: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '{udgave}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }
        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{redaktør efternavn}, {redaktør initials}. & {redaktør efternavn2}, {redaktør initials2}. (Red.). ({år}). <i>{titel}: {undertitel}</i> ({udgave}. udg.). {forlag}.')
    })

    // Ved flere bind i serien, hvor begge bind opgives
    it('handles multiple editions', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
                }],
            },
            SECTION_VERSION__edition_release: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '2',
                FIELD_PUBLICATION_SERIE: '1-3'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }
        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}). <i>{titel}: {undertitel}</i> (2. udg., Bd. 1-3). {forlag}.')
    })

    // Kun det ene bind opgives
    it('handles single editions', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
                }],
            },
            SECTION_VERSION__edition_release: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '2',
                FIELD_PUBLICATION_SERIE: '3'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }
        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}). <i>{titel}: {undertitel}</i> (2. udg., Bd. 3). {forlag}.')
    })

    // LIT-102
    it('renders original year', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
                }],
            },
            SECTION_VERSION__edition_release: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '{udgave}',
                FIELD_ORIGINAL_YEAR: '{originalår}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.render(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}). <i>{titel}</i> ({udgave}. udg.). {forlag}. (Originalværk udgivet {originalår})')
    })

    it('supplies a sort key', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
                }],
            },
            SECTION_VERSION__edition_release: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '{udgave}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{forfatter efternavn}, {forfatter initials}. ({år}) {titel}: {undertitel}')
    })

    it('supplies a sort key when author unknown', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
                }],
                checkboxes: {
                    FIELD_AUTHOR_UNKNOWN: true
                }
            },
            SECTION_VERSION__edition_release: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '{udgave}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{titel}: {undertitel} ({år})')
    })

    it('supplies a sort key when author unknown', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                fields: [{
                    FIELD_AUTHOR_LAST_NAME: '{forfatter efternavn}',
                    FIELD_AUTHOR_FIRST_NAME: '{forfatter initials}',
                }],
                checkboxes: {
                    FIELD_AUTHOR_UNKNOWN: true
                }
            },
            SECTION_VERSION__edition_release: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '{udgave}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{titel}: {undertitel} ({år})')
    })

    it('supplies a sort key when editor is primary', () => {
        const data = {
            SECTION_AUTHOR__all_true: {
                checkboxes: {
                    FIELD_AUTHOR_EDITOR: true
                }
            },
            SECTION_EDITOR: {
                fields: [{
                    FIELD_EDITOR_LAST_NAME: '{redaktør efternavn}',
                    FIELD_EDITOR_FIRST_NAME: '{redaktør initials}',
                }],
            },
            SECTION_VERSION__edition_release: {
                FIELD_PUBLICATION_YEAR_RELEASE: '{år}',
                FIELD_PUBLICATION_EDITION: '{udgave}'
            },
            SECTION_TITLE: {
                FIELD_SOURCE_TITLE: '{titel}',
                FIELD_UNDER_TITLE: '{undertitel}'
            },
            SECTION_PUBLISHER__name: {
                FIELD_PUBLISHER_NAME: '{forlag}',
            }
        }

        const citation = submitCitation(citationType, data)
        expect(citationType.sortKey(citation.data)).toEqual('{redaktør efternavn}, {redaktør initials}. ({år}) {titel}: {undertitel}')
    })
})
