import React from 'react'

import { COMPONENT_TYPES } from './inputTypes'
import { INPUT_FIELD_TYPES } from './inputFieldTypes'
import { HelpButton } from '../components/HelpButton'


const {
    FIELD_ADDITIONAL_ANNOTATIONS,
    FIELD_ART_VISITED,
    FIELD_ARTICLE_TITLE,
    FIELD_ARTIST_UNKNOWN,
    FIELD_AUTHOR_ALIAS,
    FIELD_AUTHOR_AND_PUBLISHER,
    FIELD_AUTHOR_ANONYMOUS_PART,
    FIELD_AUTHOR_ANONYMOUS,
    FIELD_AUTHOR_EDITOR,
    FIELD_AUTHOR_FIRST_NAME,
    FIELD_AUTHOR_LAST_NAME,
    FIELD_AUTHOR_UNKNOWN_PART,
    FIELD_AUTHOR_UNKNOWN,
    FIELD_CITY,
    FIELD_COMPANY_BEHIND_AI_SOLUTION,
    FIELD_COUNTRY,
    FIELD_DAY,
    FIELD_DESCRIBE_FORMAT,
    FIELD_DESCRIPTION,
    FIELD_DOI,
    FIELD_EDITOR_FIRST_NAME,
    FIELD_EDITOR_LAST_NAME,
    FIELD_EDUCATION_AND_INSTITUTION_CITY,
    FIELD_EDUCATION_AND_INSTITUTION_COUNTRY,
    FIELD_EDUCATION_AND_INSTITUTION_NAME,
    FIELD_EPISODE_NR,
    FIELD_EPISODE_TITLE,
    FIELD_INTERVIEW,
    FIELD_JOURNAL_TITLE,
    FIELD_LAW_ALIAS,
    FIELD_LAW_CHAPTER_NUMBER,
    FIELD_LAW_DEPARTMENT,
    FIELD_LAW_DOCUMENT_NUMBER,
    FIELD_LAW_DOCUMENT_TYPE,
    FIELD_LAW_NAME,
    FIELD_LAW_PAGE_NUMBER,
    FIELD_LAW_PARAGRAPH_NUMBER,
    FIELD_LAW_PUBLISHING_MEDIA,
    FIELD_LAW_RELEASE_YEAR,
    FIELD_LAW_SIGNATURE_DAY,
    FIELD_LAW_SIGNATURE_MONTH,
    FIELD_LAW_SIGNATURE_YEAR,
    FIELD_LAW_URL,
    FIELD_LOCATION,
    FIELD_MONTH,
    FIELD_MOVIE_INSTRUCTOR_IS_PRODUCER,
    FIELD_MOVIE_INSTRUCTOR_UNKNOWN,
    FIELD_MOVIE_PRODUCTION_CITY,
    FIELD_MOVIE_PRODUCTION_COUNTRY,
    FIELD_MOVIE_PRODUCTION_NAME,
    FIELD_MUSIC_COMPOSER_UKNOWN,
    FIELD_MUSIC_RECORD_CITY,
    FIELD_MUSIC_RECORD_COUNTRY,
    FIELD_MUSIC_RECORD_NAME,
    FIELD_MUSIC_SONG_TITLE,
    FIELD_MUSIC_TITLE_OF_ALBUM,
    FIELD_MUSIC_YEAR_COPYRIGHT,
    FIELD_MUSIC_YEAR_RECORDING,
    FIELD_NAME_NEWSPAPER,
    FIELD_NAME_OF_LANGUAGE_MODEL,
    FIELD_NAME_OF_PUBLISHER,
    FIELD_NAME_OF_SITE,
    FIELD_NAME_PODCAST,
    FIELD_NAME_SECTION_OR_APPENDIX,
    FIELD_NAME,
    FIELD_NODETYPE,
    FIELD_NUMBER,
    FIELD_ORIGINAL_YEAR,
    FIELD_PAGENR_FROM,
    FIELD_PAGENR_TO,
    FIELD_PART_TITLE,
    FIELD_PODCAST_ONLY_PRODUCER,
    FIELD_PRODUCTION_YEAR,
    FIELD_PUBLICATION_EDITION,
    FIELD_PUBLICATION_SERIE,
    FIELD_PUBLICATION_YEAR_RELEASE,
    FIELD_PUBLISHER_CITY,
    FIELD_PUBLISHER_COUNTRY,
    FIELD_PUBLISHER_NAME,
    FIELD_RELEASE_YEAR,
    FIELD_REPORT_NUMBER,
    FIELD_REPORT_TYPE,
    FIELD_REVIEW,
    FIELD_SEASON_NR,
    FIELD_SERIE_TITLE,
    FIELD_SOURCE_TITLE,
    FIELD_THESIS_ITEMS,
    FIELD_TYPE_OF_ART,
    FIELD_TYPE_OF_RECORDINGS,
    FIELD_UNDER_TITLE,
    FIELD_URL,
    FIELD_URL_OR_DB,
    FIELD_VERSION,
    FIELD_WORK_NUMBER,
    FIELD_YEAR_PERIOD,
    FIELD_YEAR,
} = INPUT_FIELD_TYPES

export const Sections = (props) => {
    const { onStateUpdate, initialCitationState, citationType, pathname, isbnImportedData } = props;

    return (
        citationType.sections.map(section => {
            const { componentType, className } = section
            const SectionComponent = componentType
            const onStateChange = (state) => {
                onStateUpdate({ [section.keyName]: state });
            }

            return (
                <div className="section-container" key={section.keyName}>
                    {section.title && <h2>{section.title}</h2>}
                    <div key={section.keyName} className={`${className}`} data-testid={`section-${section.keyName}`}>
                        <SectionComponent
                            section={section}
                            onStateUpdate={onStateChange}
                            initialState={initialCitationState[section.keyName]}
                            isbnImportedData={isbnImportedData}
                        />
                        <HelpButton key={pathname} sectionType={section.keyName} citationType={citationType.type} />
                    </div>
                </div>
            )
        })
    )
}

export const formatNames = (names, order, separator, firstNameFirst = 0, suffix = '') => {
    const formatName = (name) => {
        if (order.length == 1) {
            // Handle alias.
            return name[order[0]] + (suffix ? ' ' + suffix : '')
        }
        return name[order[0]] + (firstNameFirst == 0 ? '.' : '') + separator + name[order[1]] +
            (firstNameFirst == 1 ? '.' : '') + (suffix ? ' ' + suffix : '')
    }

    if (!names) {
        return
    }

    // Filter out empty names.
    names = names.filter(name => {
        return order.reduce((found, field) => {
            return found || !!name[field]
        }, false)
    })

    // Return undefined if we don't have any names.
    if (names.length == 0) {
        return
    }

    return names.map(name => {
        return formatName(name)
    })
}

export const joinNames = (formattedNames, suffix = '.') => {
    let joined = formattedNames
    if (formattedNames && Array.isArray(formattedNames)) {
        if (formattedNames.length < 2) {
            joined = formattedNames.join('');
        }
        else if (formattedNames.length < 21) {
            joined = formattedNames.slice(0, formattedNames.length - 1).join(', ') + ' & ' +
                formattedNames[formattedNames.length - 1]
        }
        else {
            joined = formattedNames.slice(0, 19).join(', ') + ', . . . ' +
                formattedNames[formattedNames.length - 1]
        }
    }

    if (joined && suffix && joined.charAt(joined.length - 1) != suffix) {
        joined += suffix
    }

    return joined;
}

// ----------------------------------------------------------------

const SECTION_AUTHOR__base = {
    componentType: COMPONENT_TYPES.INPUT_LIST,
    className: "section-author",
    title: "Forfatter"
}

const SECTION_AUTHOR__all_true = {
    ...SECTION_AUTHOR__base,
    keyName: "SECTION_AUTHOR__all_true",
    fields: [
        {
            field: FIELD_AUTHOR_LAST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_FIRST_NAME,
            required: true
        }
    ],
    checkboxes: [
        FIELD_AUTHOR_ANONYMOUS,
        FIELD_AUTHOR_UNKNOWN,
        FIELD_AUTHOR_EDITOR,
        FIELD_AUTHOR_ALIAS
    ],
    render: function (data, firstNameFirst = false, suffix = '') {
        if (data?.checkboxes?.FIELD_AUTHOR_ANONYMOUS) {
            return "Anonym."
        }
        if (data?.checkboxes?.FIELD_AUTHOR_UNKNOWN) {
            return
        }
        if (data?.checkboxes?.FIELD_AUTHOR_ALIAS) {
            return formatNames(data.inputrows, ['FIELD_AUTHOR_FIRST_NAME'], '', 0, suffix)
        }
        if (data?.checkboxes?.FIELD_AUTHOR_EDITOR) {
            return
        }

        return firstNameFirst ?
            formatNames(data.inputrows, ['FIELD_AUTHOR_FIRST_NAME', 'FIELD_AUTHOR_LAST_NAME'], ' ', 0, suffix) || '' :
            formatNames(data.inputrows, ['FIELD_AUTHOR_LAST_NAME', 'FIELD_AUTHOR_FIRST_NAME'], ', ', 1, suffix) || ''
    }
}

const SECTION_AUTHOR__eBook = {
    ...SECTION_AUTHOR__base,
    keyName: "SECTION_AUTHOR__eBook",
    fields: [
        {
            field: FIELD_AUTHOR_LAST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_FIRST_NAME,
            required: true
        },
    ],
    checkboxes: [
        FIELD_AUTHOR_ANONYMOUS,
        FIELD_AUTHOR_UNKNOWN,
        FIELD_AUTHOR_EDITOR,
        FIELD_AUTHOR_ALIAS
    ],
    render: SECTION_AUTHOR__all_true.render
}

const SECTION_AUTHOR__thesis = {
    ...SECTION_AUTHOR__base,
    keyName: "SECTION_AUTHOR__thesis",
    fields: [
        {
            field: FIELD_AUTHOR_LAST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_FIRST_NAME,
            required: true
        },
    ],
    checkboxes: [],
    render: function (data) {
        return formatNames(data.inputrows, ['FIELD_AUTHOR_LAST_NAME', 'FIELD_AUTHOR_FIRST_NAME'], ', ', 1)
    }
}

const SECTION_AUTHOR__bookPart_part = {
    ...SECTION_AUTHOR__base,
    title: "Forfatter til del",
    keyName: "SECTION_AUTHOR__bookPart_part",
    fields: [
        {
            field: FIELD_AUTHOR_LAST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_FIRST_NAME,
            required: true
        },
    ],
    checkboxes: [
        FIELD_AUTHOR_UNKNOWN_PART,
        FIELD_AUTHOR_ANONYMOUS_PART,
        FIELD_AUTHOR_ALIAS
    ],
    render: function (data) {
        if (data.checkboxes.FIELD_AUTHOR_ANONYMOUS_PART) {
            return "Anonym."
        }
        if (data.checkboxes.FIELD_AUTHOR_UNKNOWN_PART) {
            return
        }
        if (data.checkboxes.FIELD_AUTHOR_ALIAS) {
            return formatNames(data.inputrows, ['FIELD_AUTHOR_FIRST_NAME'], ', ')
        }

        return formatNames(data.inputrows, ['FIELD_AUTHOR_LAST_NAME', 'FIELD_AUTHOR_FIRST_NAME'], ', ', 1)
    }
}

const SECTION_AUTHOR__unknown_anonymous = {
    ...SECTION_AUTHOR__base,
    keyName: "SECTION_AUTHOR__unknown_anonymous",
    fields: [
        {
            field: FIELD_AUTHOR_LAST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_FIRST_NAME,
            required: true
        },
    ],
    checkboxes: [
        FIELD_AUTHOR_UNKNOWN,
        FIELD_AUTHOR_ANONYMOUS,
        FIELD_AUTHOR_ALIAS
    ],
    render: function (data) {
        if (data.checkboxes.FIELD_AUTHOR_ANONYMOUS) {
            return "Anonym."
        }
        if (data.checkboxes.FIELD_AUTHOR_UNKNOWN) {
            return
        }
        if (data.checkboxes.FIELD_AUTHOR_ALIAS) {
            return formatNames(data.inputrows, ['FIELD_AUTHOR_FIRST_NAME'], ', ')
        }
        return formatNames(data.inputrows, ['FIELD_AUTHOR_LAST_NAME', 'FIELD_AUTHOR_FIRST_NAME'], ', ', 1)
    }
}

const SECTION_AUTHOR__alias = {
    ...SECTION_AUTHOR__base,
    keyName: "SECTION_AUTHOR__alias",
    fields: [
        {
            field: FIELD_AUTHOR_LAST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_FIRST_NAME,
            required: true
        }
    ],
    checkboxes: [
        FIELD_AUTHOR_ALIAS,
    ],
    render: SECTION_AUTHOR__all_true.render
}


// ----------------------------------------------------------------

const SECTION_EDITOR = {
    keyName: "SECTION_EDITOR",
    componentType: COMPONENT_TYPES.INPUT_LIST,
    className: "section-author",
    title: "Redaktør",
    fields: [
        {
            field: FIELD_EDITOR_LAST_NAME,
            required: false
        },
        {
            field: FIELD_EDITOR_FIRST_NAME,
            required: false
        },
    ],
    checkboxes: [],
    render: function (data, first = false) {
        let order, separator, initialPos;
        if (first) {
            order = ['FIELD_EDITOR_LAST_NAME', 'FIELD_EDITOR_FIRST_NAME']
            separator = ', '
            initialPos = 1
        }
        else {
            order = ['FIELD_EDITOR_FIRST_NAME', 'FIELD_EDITOR_LAST_NAME']
            separator = ' '
            initialPos = 0
        }

        return formatNames(data.inputrows, order, separator, initialPos)
    }
}

const SECTION_EDITOR__true = {
    keyName: "SECTION_EDITOR__true",
    componentType: COMPONENT_TYPES.INPUT_LIST,
    className: "section-author",
    title: "Redaktør",
    fields: [
        {
            field: FIELD_EDITOR_LAST_NAME,
            required: true
        },
        {
            field: FIELD_EDITOR_FIRST_NAME,
            required: true
        },
    ],
    checkboxes: [],
    render: function (data, first = false) {
        let order, separator, initialPos;
        if (first) {
            order = ['FIELD_EDITOR_LAST_NAME', 'FIELD_EDITOR_FIRST_NAME']
            separator = ', '
            initialPos = 1
        }
        else {
            order = ['FIELD_EDITOR_FIRST_NAME', 'FIELD_EDITOR_LAST_NAME']
            separator = ' '
            initialPos = 0
        }

        return formatNames(data.inputrows, order, separator, initialPos)
    }
}

// ----------------------------------------------------------------

const SECTION_VERSION__base = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-version`,
    title: "Detaljer om materialet",
}

const SECTION_VERSION__edition_release = {
    ...SECTION_VERSION__base,
    keyName: "SECTION_VERSION__edition_release",
    fields: [
        {
            field: FIELD_PUBLICATION_SERIE,
            required: false
        },
        {
            field: FIELD_PUBLICATION_EDITION,
            required: true
        },
        {
            field: FIELD_PUBLICATION_YEAR_RELEASE,
            required: true
        },
        {
            field: FIELD_ORIGINAL_YEAR,
            required: false
        }
    ],
    render: function (data) {
        let edition = []
        if (data.FIELD_PUBLICATION_EDITION && data.FIELD_PUBLICATION_EDITION != '1') {
            edition.push(data.FIELD_PUBLICATION_EDITION + '. udg.')
        }
        if (data.FIELD_PUBLICATION_SERIE) {
            edition.push('Bd. ' + data.FIELD_PUBLICATION_SERIE)
        }

        return [
            data.FIELD_PUBLICATION_YEAR_RELEASE,
            edition.join(', '),
            data.FIELD_ORIGINAL_YEAR ? ' (Originalværk udgivet ' + data.FIELD_ORIGINAL_YEAR + ')' : ''
        ]
    }
}

const SECTION_VERSION = {
    ...SECTION_VERSION__base,
    keyName: "SECTION_VERSION",
    fields: [
        {
            field: FIELD_PUBLICATION_SERIE,
            required: false
        },
        {
            field: FIELD_PUBLICATION_EDITION,
            required: false
        },
        {
            field: FIELD_PUBLICATION_YEAR_RELEASE,
            required: true
        },
        {
            field: FIELD_ORIGINAL_YEAR,
            required: false
        }
    ],
    render: SECTION_VERSION__edition_release.render
}

const SECTION_VERSION__release_year = {
    ...SECTION_VERSION__base,
    keyName: "SECTION_VERSION__release_year",
    fields: [
        {
            field: FIELD_PUBLICATION_YEAR_RELEASE,
            required: true
        },
    ],
    render: function (data) {
        return data.FIELD_PUBLICATION_YEAR_RELEASE
    }
}

const SECTION_VERSION__releaseyear_orginalyear = {
    ...SECTION_VERSION__base,
    className: `section-2-col`,
    keyName: "SECTION_VERSION__releaseyear_orginalyear",
    fields: [
        {
            field: FIELD_PUBLICATION_YEAR_RELEASE,
            required: true
        },
        {
            field: FIELD_ORIGINAL_YEAR,
            required: false
        },
    ],
    render: function (data) {
        return [
            data.FIELD_PUBLICATION_YEAR_RELEASE,
            data.FIELD_ORIGINAL_YEAR ? ' (Originalværk udgivet ' + data.FIELD_ORIGINAL_YEAR + ')' : ''
        ]
    }
}


// ----------------------------------------------------------------

const SECTION_REPORT = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-2-col`,
    title: "Detaljer om rapporten",
    keyName: "SECTION_REPORT",
    fields: [
        {
            field: FIELD_REPORT_NUMBER,
            required: false
        },
        {
            field: FIELD_REPORT_TYPE,
            required: false
        }
    ],
    render: function (data) {
        return (data.FIELD_REPORT_NUMBER ? ' (' + data.FIELD_REPORT_NUMBER + ')' : '') +
            (data.FIELD_REPORT_TYPE ? ' [' + data.FIELD_REPORT_TYPE + ']' : '')
    }
}


// ----------------------------------------------------------------
const SECTION_PUBLISHER__base = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-publisher`,
    title: "Forlag",
}


const SECTION_PUBLISHER = {
    ...SECTION_PUBLISHER__base,
    keyName: "SECTION_PUBLISHER",
    fields: [
        {
            field: FIELD_PUBLISHER_NAME,
            required: true
        },
        {
            field: FIELD_PUBLISHER_CITY,
            required: false
        },
        {
            field: FIELD_PUBLISHER_COUNTRY,
            required: false
        },
    ],
    render: function (data) {
        const loc = [data.FIELD_PUBLISHER_CITY, data.FIELD_PUBLISHER_COUNTRY].filter(item => item).join(', ')
        return (loc ? loc + ': ' : '') + data.FIELD_PUBLISHER_NAME
    }
}

const SECTION_PUBLISHER__name = {
    ...SECTION_PUBLISHER__base,
    keyName: "SECTION_PUBLISHER__name",
    fields: [
        {
            field: FIELD_PUBLISHER_NAME,
            required: true
        }
    ],
    render: data => data.FIELD_PUBLISHER_NAME
};

const SECTION_PUBLISHER_EDITOR = {
    componentType: COMPONENT_TYPES.INPUT_FIELD_CHECKBOX,
    className: `section-publisher`,
    title: "Forlag / Udgiver",
    keyName: "SECTION_PUBLISHER_EDITOR",
    fields: [
        {
            field: FIELD_PUBLISHER_NAME,
            required: true
        }
    ],
    checkboxes: [
        FIELD_AUTHOR_AND_PUBLISHER
    ],
    render: function (data) {
        return data.checkboxes.FIELD_AUTHOR_AND_PUBLISHER ? '' : data.fields.FIELD_PUBLISHER_NAME
    }
};


const SECTION_PUBLISHER__name__false = {
    ...SECTION_PUBLISHER__base,
    keyName: "SECTION_PUBLISHER__name__false",
    fields: [
        {
            field: FIELD_PUBLISHER_NAME,
            required: false
        }
    ],
    render: data => data.FIELD_PUBLISHER_NAME
};

const SECTION_PUBLISHER__eBook = {
    ...SECTION_PUBLISHER__base,
    keyName: "SECTION_PUBLISHER__eBook",
    fields: [
        {
            field: FIELD_PUBLISHER_NAME,
            required: false
        },
    ],
    render: SECTION_PUBLISHER.render
}

const SECTION_PUBLISHER__thesis = {
    ...SECTION_PUBLISHER__base,
    keyName: "SECTION_PUBLISHER__thesis",
    fields: [
        {
            field: FIELD_PUBLISHER_CITY,
            required: false
        },
        {
            field: FIELD_PUBLISHER_COUNTRY,
            required: false
        }
    ]
}

const SECTION_PUBLISHER__all_false = {
    ...SECTION_PUBLISHER__base,
    keyName: "SECTION_PUBLISHER__all_false",
    fields: [
        {
            field: FIELD_PUBLISHER_NAME,
            required: false
        },
        {
            field: FIELD_PUBLISHER_CITY,
            required: false
        },
        {
            field: FIELD_PUBLISHER_COUNTRY,
            required: false
        },
    ],
    render: SECTION_PUBLISHER.render
}

const SECTION_PUBLISHER_PERSONS = {
    componentType: COMPONENT_TYPES.INPUT_LIST,
    className: "section-author",
    title: "Udgiver",
    keyName: "SECTION_PUBLISHER_PERSONS",
    fields: [
        {
            field: FIELD_AUTHOR_LAST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_FIRST_NAME,
            required: true
        }
    ],
    checkboxes: [
        FIELD_AUTHOR_ALIAS,
    ],
    render: SECTION_AUTHOR__all_true.render
}


const SECTION_PUBLISHER_PERSONS__name = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-1-col`,
    title: "Udgiver",
    keyName: "SECTION_PUBLISHER_PERSONS__name",
    fields: [
        {
            field: FIELD_NAME,
            required: true
        },
    ],
    render: data => data.FIELD_NAME
}



// ----------------------------------------------------------------

const SECTION_TITLE__base = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-title`,
    title: null
}

const SECTION_TITLE = {
    ...SECTION_TITLE__base,
    keyName: "SECTION_TITLE",
    fields: [
        {
            field: FIELD_SOURCE_TITLE,
            required: true
        },
        {
            field: FIELD_UNDER_TITLE,
            required: false
        }
    ],
    render: function (data) {
        return data.FIELD_SOURCE_TITLE + (data.FIELD_UNDER_TITLE ? ': ' + data.FIELD_UNDER_TITLE : '')
    }
}

const SECTION_TITLE__movie = {
    ...SECTION_TITLE__base,
    keyName: "SECTION_TITLE__movie",
    fields: [
        {
            field: FIELD_SOURCE_TITLE,
            required: true
        },
        {
            field: FIELD_SERIE_TITLE,
            required: false
        }
    ],
    render: function (data) {
        return data.FIELD_SOURCE_TITLE + (data.FIELD_SERIE_TITLE ? ': ' + data.FIELD_SERIE_TITLE : '')
    }
}

const SECTION_PART_TITLE__bookPart = {
    ...SECTION_TITLE__base,
    keyName: "SECTION_PART_TITLE__bookPart",
    fields: [
        {
            field: FIELD_PART_TITLE,
            required: true
        }
    ],
    render: function (data) {
        return data.FIELD_PART_TITLE
    }
}

const SECTION_TITLE__journal = {
    ...SECTION_TITLE__base,
    keyName: "SECTION_TITLE__journal",
    fields: [
        {
            field: FIELD_ARTICLE_TITLE,
            required: true
        },
        {
            field: FIELD_UNDER_TITLE,
            required: false
        },
        {
            field: FIELD_JOURNAL_TITLE,
            required: true
        },
    ],
    render: data => [
        data.FIELD_ARTICLE_TITLE + (data.FIELD_UNDER_TITLE ? ': ' + data.FIELD_UNDER_TITLE : ''),
        data.FIELD_ARTICLE_TITLE,
        data.FIELD_UNDER_TITLE,
        data.FIELD_JOURNAL_TITLE
    ]
}

const SECTION_TITLE_title = {
    ...SECTION_TITLE__base,
    keyName: "SECTION_TITLE_title",
    fields: [
        {
            field: FIELD_SOURCE_TITLE,
            required: true
        }
    ],
    render: function (data) {
        return data.FIELD_SOURCE_TITLE
    }
}

const SECTION_TITLE_ORIGINAL_LANGUAGE = {
    ...SECTION_TITLE__base,
    title: "Titel på andet sprog",
    keyName: "SECTION_TITLE_ORIGINAL_LANGUAGE",
    fields: [
        {
            field: FIELD_SOURCE_TITLE,
            required: false
        },
        {
            field: FIELD_UNDER_TITLE,
            required: false
        }
    ],
    render: SECTION_TITLE.render
}

const SECTION_TITLE_serie = {
    ...SECTION_TITLE__base,
    title: null,
    keyName: "SECTION_TITLE_serie",
    fields: [
        {
            field: FIELD_SOURCE_TITLE,
            required: true
        },
        {
            field: FIELD_EPISODE_TITLE,
            required: false
        }
    ],
    render: data => [data.FIELD_SOURCE_TITLE, data.FIELD_EPISODE_TITLE]
}


// ----------------------------------------------------------------

const SECTION_PAGE_NR = {
    keyName: "SECTION_PAGE_NR",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-2-col`,
    title: "Sidetal",
    fields: [
        {
            field: FIELD_PAGENR_FROM,
            required: false
        },
        {
            field: FIELD_PAGENR_TO,
            required: false
        }
    ],
    render: function (data) {
        const from = data.FIELD_PAGENR_FROM
        const to = data.FIELD_PAGENR_TO
        if (!from && !to) {
            return
        }
        return 's. ' + (from && to ? from + '-' + to : (from ? from : to))
    }
}

const SECTION_PAGE_NR__list = {
    keyName: "SECTION_PAGE_NR__list",
    componentType: COMPONENT_TYPES.INPUT_LIST,
    className: '',
    title: "Sidetal",
    fields: [
        {
            field: FIELD_PAGENR_FROM,
            required: false
        },
        {
            field: FIELD_PAGENR_TO,
            required: false
        }
    ],
    checkboxes: [],
    render: function (data, esses = true) {
        const es = esses ? 's. ' : ''
        return data.inputrows.map(item => {
            if (item.FIELD_PAGENR_FROM && item.FIELD_PAGENR_TO) {
                if (item.FIELD_PAGENR_FROM == item.FIELD_PAGENR_TO) {
                    return es + item.FIELD_PAGENR_FROM
                }
                else {
                    return es + item.FIELD_PAGENR_FROM + '-' + item.FIELD_PAGENR_TO
                }
            }
            return [item.FIELD_PAGENR_FROM, item.FIELD_PAGENR_TO].reduce((last, val) => (val && es + val) || last, null)
        }).filter(item => !!item).join(', ')
    }
}

// ----------------------------------------------------------------


const SECTION_MATERIAL_ID = {
    keyName: "SECTION_MATERIAL_ID",
    componentType: COMPONENT_TYPES.INPUT_TOGGLE_FIELD,
    className: `section-material-id`,
    title: "URL, databasenavn eller DOI",
    fields: [
        {
            field: FIELD_URL_OR_DB,
            required: true
        },
        {
            field: FIELD_DOI,
            required: true
        }
    ],
    render: function (data) {
        if (data.toggleIndex != 1) {
            return data.FIELD_URL_OR_DB
        }
        else {
            return data.FIELD_DOI
        }
    }
}


const SECTION_MATERIAL_ID__false = {
    keyName: "SECTION_MATERIAL_ID__false",
    componentType: COMPONENT_TYPES.INPUT_TOGGLE_FIELD,
    className: `section-material-id`,
    title: "URL, databasenavn eller DOI",
    fields: [
        {
            field: FIELD_URL_OR_DB,
            required: false
        },
        {
            field: FIELD_DOI,
            required: false
        }
    ],
    render: function (data) {
        if (data.toggleIndex != 1) {
            return data.FIELD_URL_OR_DB
        }
        else {
            return data.FIELD_DOI
        }
    }
}

const SECTION_MATERIAL_ID__url_false = {
    keyName: "SECTION_MATERIAL_ID__url_false",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-material-id`,
    title: null,
    fields: [
        {
            field: FIELD_URL_OR_DB,
            required: false
        }
    ],
    render: function (data, accessDate) {
        return data.FIELD_URL_OR_DB ? (accessDate ? 'Lokaliseret den ' + accessDate + ' på ' : '') + data.FIELD_URL_OR_DB : ''
    }
}

const SECTION_MATERIAL_ID__url_true = {
    keyName: "SECTION_MATERIAL_ID__url_true",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-material-id`,
    title: null,
    fields: [
        {
            field: FIELD_URL_OR_DB,
            required: true
        }
    ],
    render: SECTION_MATERIAL_ID__url_false.render
}

const SECTION_MATERIAL_ID__all_true = {
    keyName: "SECTION_MATERIAL_ID__all_true",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-1-col`,
    title: null,
    fields: [
        {
            field: FIELD_NAME_OF_SITE,
            required: true
        },
        {
            field: FIELD_URL_OR_DB,
            required: true
        }
    ],
    render: function (data, accessDate, italize = false) {
        if (!data.FIELD_NAME_OF_SITE && !data.FIELD_URL_OR_DB) {
            return ''
        }
        return (italize ? '<i>' : '') + data.FIELD_NAME_OF_SITE +
            (italize ? '</i>' : '') +
            '. ' + (accessDate ? 'Lokaliseret den ' + accessDate + ' på ' : '') + data.FIELD_URL_OR_DB
    }
}

const SECTION_MATERIAL_ID_AND_DOI = {
    keyName: "SECTION_MATERIAL_ID_AND_DOI",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-1-col`,
    title: "URL, databasenavn eller DOI",
    fields: [
        {
            field: FIELD_NAME_OF_SITE,
            required: false
        },
        {
            field: FIELD_URL_OR_DB,
            required: false
        }
    ],
    render: SECTION_MATERIAL_ID__all_true.render
}

const SECTION_MATERIAL_ID_AND_DOI__publisher__true = {
    keyName: "SECTION_MATERIAL_ID_AND_DOI__publisher__true",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-1-col`,
    title: "URL, databasenavn eller DOI",
    fields: [
        {
            field: FIELD_NAME_OF_PUBLISHER,
            required: true
        },
        {
            field: FIELD_URL_OR_DB,
            required: true
        }
    ],
    render: function (data, accessDate, italize = false) {
        return data.FIELD_URL_OR_DB
    }
}


// ----------------------------------------------------------------

const SECTION_EDUCATION_AND_INSTITUTION = {
    keyName: "SECTION_EDUCATION_AND_INSTITUTION",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-education-and-institution`,
    title: "Uddannelse & Institution",
    fields: [
        {
            field: FIELD_EDUCATION_AND_INSTITUTION_NAME,
            required: false
        },
        {
            field: FIELD_EDUCATION_AND_INSTITUTION_CITY,
            required: false
        },
        {
            field: FIELD_EDUCATION_AND_INSTITUTION_COUNTRY,
            required: false
        },
    ],
    render: function (data) {
        return data.FIELD_EDUCATION_AND_INSTITUTION_NAME +
            (data.FIELD_EDUCATION_AND_INSTITUTION_CITY ? ', ' +
                data.FIELD_EDUCATION_AND_INSTITUTION_CITY : '')
    }
}

const SECTION_EDUCATION_AND_INSTITUTION__name__false = {
    keyName: "SECTION_EDUCATION_AND_INSTITUTION__name__false",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-education-and-institution`,
    title: "Uddannelse & Institution",
    fields: [
        {
            field: FIELD_EDUCATION_AND_INSTITUTION_NAME,
            required: false
        }
    ],
    render: data => data.FIELD_EDUCATION_AND_INSTITUTION_NAME
};

const SECTION_EDUCATION_AND_INSTITUTION__name__true = {
    keyName: "SECTION_EDUCATION_AND_INSTITUTION__name__true",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-education-and-institution`,
    title: "Uddannelse & Institution",
    fields: [
        {
            field: FIELD_EDUCATION_AND_INSTITUTION_NAME,
            required: true
        }
    ],
    render: data => data.FIELD_EDUCATION_AND_INSTITUTION_NAME
};


// ----------------------------------------------------------------

// MISSING
const SECTION_THESIS_TYPES = {
    keyName: "SECTION_THESIS_TYPES",
    componentType: COMPONENT_TYPES.INPUT_DROPDOWN,
    className: `section-thesis-types`,
    title: "Type",
    fields: FIELD_THESIS_ITEMS,
    render: function (data) {
        return data.value
    }
}

// ----------------------------------------------------------------

const SECTION_NAME_OF_SECTION_OR_APPENDIX = {
    keyName: "SECTION_NAME_OF_SECTION_OR_APPENDIX",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-section-or-appendix`,
    title: null,
    fields: [
        {
            field: FIELD_NAME_SECTION_OR_APPENDIX,
            required: false
        },
    ],
    render: function (data) {
        return data.FIELD_NAME_SECTION_OR_APPENDIX ? ', ' + data.FIELD_NAME_SECTION_OR_APPENDIX : ''
    }
}

const SECTION_NAME_OF_NEWSPAPER = {
    keyName: "SECTION_NAME_OF_NEWSPAPER",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-newspaper`,
    title: null,
    fields: [
        {
            field: FIELD_NAME_NEWSPAPER,
            required: true
        },
    ],
    render: function (data) {
        return data.FIELD_NAME_NEWSPAPER
    }
}

// ----------------------------------------------------------------

const SECTION_RELEASE_DATE = {
    keyName: "SECTION_RELEASE_DATE",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-3-col`,
    title: "Udgivelsesdato",
    fields: [
        {
            field: FIELD_DAY,
            required: false
        },
        {
            field: FIELD_MONTH,
            required: false
        },
        {
            field: FIELD_YEAR,
            required: false
        },
    ],
    render: data => [
        data.FIELD_YEAR,
        data.FIELD_DAY,
        data.FIELD_MONTH,
        data.FIELD_YEAR ?
            data.FIELD_YEAR + (data.FIELD_MONTH ?
                ', ' + (data.FIELD_DAY ? data.FIELD_DAY + '. ' : '') + data.FIELD_MONTH
                : '')
            : 's.d.'
    ]
}

const SECTION_RELEASE_DATE__true = {
    keyName: "SECTION_RELEASE_DATE__true",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-3-col`,
    title: "Udgivelsesdato",
    fields: [
        {
            field: FIELD_DAY,
            required: true
        },
        {
            field: FIELD_MONTH,
            required: true
        },
        {
            field: FIELD_YEAR,
            required: true
        },
    ],
    render: function (data) {
        return [data.FIELD_YEAR, data.FIELD_DAY, data.FIELD_MONTH,
        data.FIELD_YEAR + ', ' + data.FIELD_DAY + '. ' + data.FIELD_MONTH]
    }
}

const SECTION_RELEASE_DATE__year__true = {
    keyName: "SECTION_RELEASE_DATE__year__true",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-3-col`,
    title: "Udgivelsesdato",
    fields: [
        {
            field: FIELD_DAY,
            required: false
        },
        {
            field: FIELD_MONTH,
            required: false
        },
        {
            field: FIELD_YEAR,
            required: true
        },
    ],
    render: SECTION_RELEASE_DATE.render
}

const SECTION_LOCALIZATION_DATE = {
    keyName: "SECTION_LOCALIZATION_DATE",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-3-col`,
    title: "Lokaliseringsdato",
    fields: [
        {
            field: FIELD_DAY,
            required: false
        },
        {
            field: FIELD_MONTH,
            required: false
        },
        {
            field: FIELD_YEAR,
            required: false
        },
    ],
    render: function (data) {
        return [data.FIELD_YEAR, data.FIELD_DAY, data.FIELD_MONTH,
        (data.FIELD_DAY ? data.FIELD_DAY + '. ' : '') +
        (data.FIELD_MONTH ? data.FIELD_MONTH + ' ' : '') +
        (data.FIELD_YEAR ? data.FIELD_YEAR : '')]
    }
}

const SECTION_PUBLICATION_DATE = {
    keyName: "SECTION_PUBLICATION_DATE",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-3-col`,
    title: "Publiceringsdato",
    fields: [
        {
            field: FIELD_DAY,
            required: false
        },
        {
            field: FIELD_MONTH,
            required: false
        },
        {
            field: FIELD_YEAR,
            required: false
        },
    ],
    render: SECTION_RELEASE_DATE.render
}

// ----------------------------------------------------------------

const SECTION_MOVIE_PRODUCTION = {
    keyName: "SECTION_MOVIE_PRODUCTION",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-3-col`,
    title: "Filmselskab",
    fields: [
        {
            field: FIELD_MOVIE_PRODUCTION_NAME,
            required: false
        },
        {
            field: FIELD_MOVIE_PRODUCTION_CITY,
            required: false
        },
        {
            field: FIELD_MOVIE_PRODUCTION_COUNTRY,
            required: false
        },
    ],
    render: function (data) {
        const loc = [data.FIELD_MOVIE_PRODUCTION_CITY, data.FIELD_MOVIE_PRODUCTION_COUNTRY].filter(item => item).join(', ')
        return (loc ? loc + ': ' : '') + data.FIELD_MOVIE_PRODUCTION_NAME
    }
}

const SECTION_MOVIE_PRODUCTION__name__false = {
    keyName: "SECTION_MOVIE_PRODUCTION__name__false",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-1-col`,
    title: "Filmselskab",
    fields: [
        {
            field: FIELD_MOVIE_PRODUCTION_NAME,
            required: false
        }
    ],
    render: data => data.FIELD_MOVIE_PRODUCTION_NAME
};

const SECTION_PROGRAM_PRODUCTION = {
    keyName: "SECTION_PROGRAM_PRODUCTION",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-1-col`,
    title: "Produktionsselskab",
    fields: [
        {
            field: FIELD_NAME,
            required: true
        }
    ],
    render: function (data) {
        return data.FIELD_NAME
    }
}


const SECTION_PROGRAM_SCRIPT_WRITER = {
    keyName: "SECTION_PROGRAM_SCRIPT_WRITER",
    componentType: COMPONENT_TYPES.INPUT_LIST,
    className: "section-author",
    title: "Manuskriptforfatter",
    fields: [
        {
            field: FIELD_AUTHOR_LAST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_FIRST_NAME,
            required: true
        }
    ],
    checkboxes: [
        FIELD_AUTHOR_ALIAS
    ],
    render: (data, noSuffix, extra = '') => {
        const role = 'Manuskriptforfatter' + (extra ? ' & ' + extra : '')
        const suffix = noSuffix ? '' : '(' + role + ')'
        return SECTION_AUTHOR__all_true.render(data, false, suffix)
    }
}

// ----------------------------------------------------------------

const SECTION_ADDTIONAL_ANNOTATIONS = {
    keyName: "SECTION_ADDTIONAL_ANNOTATIONS",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-1-col`,
    title: null,
    fields: [
        {
            field: FIELD_ADDITIONAL_ANNOTATIONS,
            required: false
        }
    ],
    render: function (data) {
        return data.FIELD_ADDITIONAL_ANNOTATIONS
    }
}


const SECTION_ADDTIONAL_ANNOTATIONS__true = {
    keyName: "SECTION_ADDTIONAL_ANNOTATIONS__true",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-1-col`,
    title: null,
    fields: [
        {
            field: FIELD_ADDITIONAL_ANNOTATIONS,
            required: true
        }
    ],
    render: data => data.FIELD_ADDITIONAL_ANNOTATIONS
}

// ----------------------------------------------------------------

const SECTION_INSTRUCTOR = {
    componentType: COMPONENT_TYPES.INPUT_LIST,
    className: "section-author",
    title: "Instruktør",
    keyName: "SECTION_INSTRUCTOR",
    fields: [
        {
            field: FIELD_AUTHOR_LAST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_FIRST_NAME,
            required: true
        }
    ],
    checkboxes: [
        FIELD_AUTHOR_ALIAS,
    ],
    render: function (data, plain = false, firstNameFirst = false) {
        const suffix = plain ? null : '(Instruktør)'

        if (data.checkboxes.FIELD_AUTHOR_ALIAS) {
            return formatNames(data.inputrows, ['FIELD_AUTHOR_FIRST_NAME'], '', 0, suffix)
        }

        return firstNameFirst ?
            formatNames(data.inputrows, ['FIELD_AUTHOR_FIRST_NAME', 'FIELD_AUTHOR_LAST_NAME'], ' ', 0, suffix) :
            formatNames(data.inputrows, ['FIELD_AUTHOR_LAST_NAME', 'FIELD_AUTHOR_FIRST_NAME'], ', ', 1, suffix)
    }
}

const SECTION_INSTRUCTOR__with_checkbox = {
    componentType: COMPONENT_TYPES.INPUT_LIST,
    className: "section-author",
    title: "Instruktør",
    keyName: "SECTION_INSTRUCTOR__with_checkbox",
    fields: [
        {
            field: FIELD_AUTHOR_LAST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_FIRST_NAME,
            required: true
        }
    ],
    checkboxes: [
        FIELD_AUTHOR_ALIAS,
        FIELD_MOVIE_INSTRUCTOR_IS_PRODUCER
    ],
    render: function (data, plain = false) {
        if (data.checkboxes.FIELD_MOVIE_INSTRUCTOR_IS_PRODUCER) {
            return
        }
        return SECTION_AUTHOR__all_true.render(data, false, (plain ? '' : '(Instruktør)'))
    }
}

const SECTION_INSTRUCTOR__unknown = {
    componentType: COMPONENT_TYPES.INPUT_LIST,
    className: "section-author",
    title: "Instruktør",
    keyName: "SECTION_INSTRUCTOR__unknown",
    fields: [
        {
            field: FIELD_AUTHOR_LAST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_FIRST_NAME,
            required: true
        }
    ],
    checkboxes: [
        FIELD_MOVIE_INSTRUCTOR_UNKNOWN
    ],
    render: (data, plain = false) => {
        return data.checkboxes.FIELD_MOVIE_INSTRUCTOR_UNKNOWN ? null : SECTION_INSTRUCTOR__with_checkbox.render(data, plain)
    }
}

const SECTION_PRODUCER = {
    componentType: COMPONENT_TYPES.INPUT_LIST,
    className: "section-author",
    title: "Producer",
    keyName: "SECTION_PRODUCER",
    fields: [
        {
            field: FIELD_AUTHOR_LAST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_FIRST_NAME,
            required: true
        }
    ],
    checkboxes: [],
    render: function (data, isInstructor = false, noSuffix = false, firstNameFirst = false) {
        if (firstNameFirst) {
            const names = SECTION_AUTHOR__all_true.render(data, firstNameFirst)
            const plural = names.length > 1
            let suffix = ''
            if (!noSuffix) {
                suffix = ' (Producer' + (plural ? 'e' : '') + ')'
            }
            return joinNames(names, '') + suffix
        } else {
            return SECTION_AUTHOR__all_true.render(data, firstNameFirst,
                (noSuffix ? '' : '(Producer)'))
        }
    }
}

const SECTION_PRODUCER__false = {
    componentType: COMPONENT_TYPES.INPUT_LIST,
    className: "section-author",
    title: "Producer",
    keyName: "SECTION_PRODUCER__false",
    fields: [
        {
            field: FIELD_AUTHOR_LAST_NAME,
            required: false
        },
        {
            field: FIELD_AUTHOR_FIRST_NAME,
            required: false
        }
    ],
    checkboxes: [],
    render: SECTION_PRODUCER.render
}

const SECTION_PRODUCER_host_false = {
    componentType: COMPONENT_TYPES.INPUT_LIST,
    className: "section-author",
    title: "Producer",
    keyName: "SECTION_PRODUCER_host_false",
    fields: [
        {
            field: FIELD_AUTHOR_LAST_NAME,
            required: false
        },
        {
            field: FIELD_AUTHOR_FIRST_NAME,
            required: false
        }
    ],
    checkboxes: [],
    render: function (data, ignored = false, noSuffix = false) {
        const suffix = (noSuffix ? '' : '(Producer' + (data.checkboxes.FIELD_PODCAST_ONLY_PRODUCER ? ', Vært' : '') + ')');
        const render = SECTION_AUTHOR__all_true.render(data, false, suffix)
        return render ? render : ''
    }
}

const SECTION_HOST = {
    componentType: COMPONENT_TYPES.INPUT_LIST,
    className: "section-author",
    title: "Vært",
    keyName: "SECTION_HOST",
    fields: [
        {
            field: FIELD_AUTHOR_LAST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_FIRST_NAME,
            required: true
        }
    ],
    checkboxes: [
        FIELD_PODCAST_ONLY_PRODUCER
    ],
    render: (data, withSuffix = false) => {
        return (data.checkboxes.FIELD_PODCAST_ONLY_PRODUCER ? null : formatNames(
            data.inputrows,
            ['FIELD_AUTHOR_LAST_NAME', 'FIELD_AUTHOR_FIRST_NAME'],
            ', ',
            1,
            (withSuffix ? '(Vært)' : '')
        ))
    }
}

// ----------------------------------------------------------------

const SECTION_MUSIC_COMPOSER = {
    componentType: COMPONENT_TYPES.INPUT_LIST,
    className: "section-author",
    title: "Komponist",
    keyName: "SECTION_MUSIC_COMPOSER",
    fields: [
        {
            field: FIELD_AUTHOR_LAST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_FIRST_NAME,
            required: true
        }
    ],
    checkboxes: [
        FIELD_AUTHOR_ALIAS,
        FIELD_MUSIC_COMPOSER_UKNOWN,
    ],
    render: function (data) {
        if (data.checkboxes.FIELD_MUSIC_COMPOSER_UKNOWN) {
            return
        }
        return SECTION_AUTHOR__all_true.render(data)
    }

}

const SECTION_MUSIC_ARTIST = {
    componentType: COMPONENT_TYPES.INPUT_LIST,
    className: "section-author",
    title: "Udøvende kunstner",
    keyName: "SECTION_MUSIC_ARTIST",
    fields: [
        {
            field: FIELD_AUTHOR_LAST_NAME,
            required: false
        },
        {
            field: FIELD_AUTHOR_FIRST_NAME,
            required: false
        }
    ],
    checkboxes: [
        FIELD_AUTHOR_ALIAS,
    ],
    render: function (data, firstNameFirst = false) {
        if (data.checkboxes.FIELD_AUTHOR_ALIAS) {
            return formatNames(data.inputrows, ['FIELD_AUTHOR_FIRST_NAME'], '', 0)
        }

        return firstNameFirst ?
            formatNames(data.inputrows, ['FIELD_AUTHOR_FIRST_NAME', 'FIELD_AUTHOR_LAST_NAME'], ' ', 0, '') :
            formatNames(data.inputrows, ['FIELD_AUTHOR_LAST_NAME', 'FIELD_AUTHOR_FIRST_NAME'], ', ', 1, '')
    }
}

const SECTION_MUSIC_ARTIST__true = {
    componentType: COMPONENT_TYPES.INPUT_LIST,
    className: "section-author",
    title: "Udøvende kunstner",
    keyName: "SECTION_MUSIC_ARTIST__true",
    fields: [
        {
            field: FIELD_AUTHOR_LAST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_FIRST_NAME,
            required: true
        }
    ],
    checkboxes: [
        FIELD_AUTHOR_ALIAS,
    ],
    render: SECTION_MUSIC_ARTIST.render
}

const SECTION_MUSIC_RECORD = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "section-2-col",
    title: "Pladeselskab",
    keyName: "SECTION_MUSIC_RECORD",
    fields: [
        {
            field: FIELD_MUSIC_RECORD_NAME,
            required: false
        },
        {
            field: FIELD_MUSIC_RECORD_CITY,
            required: false
        },
        {
            field: FIELD_MUSIC_RECORD_COUNTRY,
            required: false
        }
    ],
    render: function (data) {
        return [data.FIELD_MUSIC_RECORD_NAME, data.FIELD_MUSIC_RECORD_CITY, data.FIELD_MUSIC_RECORD_COUNTRY]
    }
}

const SECTION_MUSIC_RECORD__name__false = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "section-1-col",
    title: "Pladeselskab",
    keyName: "SECTION_MUSIC_RECORD__name__false",
    fields: [
        {
            field: FIELD_MUSIC_RECORD_NAME,
            required: false
        }
    ],
    render: data => data.FIELD_MUSIC_RECORD_NAME
};


const SECTION_MUSIC_TITLE = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "section-2-col",
    title: null,
    keyName: "SECTION_MUSIC_TITLE",
    fields: [
        {
            field: FIELD_MUSIC_SONG_TITLE,
            required: true
        },
        {
            field: FIELD_MUSIC_TITLE_OF_ALBUM,
            required: true
        }
    ],
    render: function (data) {
        return [data.FIELD_MUSIC_SONG_TITLE, data.FIELD_MUSIC_TITLE_OF_ALBUM]
    }
}

const SECTION_MUSIC_ALBUM = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "section-1-col",
    title: null,
    keyName: "SECTION_MUSIC_ALBUM",
    fields: [
        {
            field: FIELD_MUSIC_TITLE_OF_ALBUM,
            required: true
        }
    ],
    render: function (data) {
        // Using the same position as SECTION_MUSIC_TITLE.
        return ['', data.FIELD_MUSIC_TITLE_OF_ALBUM]
    }

}


const SECTION_MUSIC_YEAR = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "section-2-col",
    title: null,
    keyName: "SECTION_MUSIC_YEAR",
    fields: [
        {
            field: FIELD_MUSIC_YEAR_COPYRIGHT,
            required: false
        },
        {
            field: FIELD_ORIGINAL_YEAR,
            required: false
        }
    ],
    render: function (data) {
        return [data.FIELD_MUSIC_YEAR_COPYRIGHT, data.FIELD_MUSIC_YEAR_RECORDING, data.FIELD_ORIGINAL_YEAR]
    }
}

const SECTION_MUSIC_YEAR__copyright_true = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "section-2-col",
    title: null,
    keyName: "SECTION_MUSIC_YEAR__copyright_true",
    fields: [
        {
            field: FIELD_MUSIC_YEAR_COPYRIGHT,
            required: true
        },
        {
            field: FIELD_MUSIC_YEAR_RECORDING,
            required: false
        }
    ],
    render: SECTION_MUSIC_YEAR.render
}

// ----------------------------------------------------------------


const SECTION_DESCRIBE_FORMAT = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "",
    title: null,
    keyName: "SECTION_DESCRIBE_FORMAT",
    fields: [
        {
            field: FIELD_DESCRIBE_FORMAT,
            required: true
        }
    ],
    render: function (data) {
        return data.FIELD_DESCRIBE_FORMAT
    }
}

const SECTION_ABOUT_REVIEW = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "",
    title: null,
    keyName: "SECTION_ABOUT_REVIEW",
    fields: [
        {
            field: FIELD_REVIEW,
            required: true
        }
    ],
    render: data => data.FIELD_REVIEW
}

const SECTION_ABOUT_INTERVIEW = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "",
    title: null,
    keyName: "SECTION_ABOUT_INTERVIEW",
    fields: [
        {
            field: FIELD_INTERVIEW,
            required: true
        }
    ],
    render: data => data.FIELD_INTERVIEW
}

const SECTION_PHYSICAL_LOCATION = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "section-2-col",
    title: "Fysisk lokation",
    keyName: "SECTION_PHYSICAL_LOCATION",
    fields: [
        {
            field: FIELD_LOCATION,
            required: true
        },
        {
            field: FIELD_CITY,
            required: true
        },
        {
            field: FIELD_COUNTRY,
            required: false
        },
    ],
    render: function (data) {
        return [data.FIELD_LOCATION, data.FIELD_CITY, data.FIELD_COUNTRY]
    }
}


const SECTION_ART_ARTIST = {
    componentType: COMPONENT_TYPES.INPUT_LIST,
    className: "section-author",
    title: "Kunstner",
    keyName: "SECTION_ART_ARTIST",
    fields: [
        {
            field: FIELD_AUTHOR_LAST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_FIRST_NAME,
            required: true
        }
    ],
    checkboxes: [
        FIELD_AUTHOR_ALIAS,
        FIELD_ARTIST_UNKNOWN,
    ],
    render: function (data) {
        if (data.checkboxes.FIELD_ARTIST_UNKNOWN) {
            return
        }
        if (data.checkboxes.FIELD_AUTHOR_ALIAS) {
            return formatNames(data.inputrows, ['FIELD_AUTHOR_FIRST_NAME'], '', 0)
        }
        return formatNames(data.inputrows, ['FIELD_AUTHOR_LAST_NAME', 'FIELD_AUTHOR_FIRST_NAME'], ', ', 1)
    }
}


const SECTION_TYPE_OF_ART = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "",
    title: null,
    keyName: "SECTION_TYPE_OF_ART",
    fields: [
        {
            field: FIELD_TYPE_OF_ART,
            required: true
        }
    ],
    render: function (data) {
        return data.FIELD_TYPE_OF_ART
    }
}

const SECTION_PRODUCTION_YEAR = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "",
    title: null,
    keyName: "SECTION_PRODUCTION_YEAR",
    fields: [
        {
            field: FIELD_PRODUCTION_YEAR,
            required: true
        }
    ],
    render: function (data) {
        return data.FIELD_PRODUCTION_YEAR
    }
}

const SECTION_YEAR_AND_NUMBER = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "section-2-col",
    title: null,
    keyName: "SECTION_YEAR_AND_NUMBER",
    fields: [
        {
            field: FIELD_YEAR_PERIOD,
            required: false
        },
        {
            field: FIELD_NUMBER,
            required: true
        },
    ],
    render: data => [
        (data.FIELD_YEAR_PERIOD ? data.FIELD_YEAR_PERIOD : '') + '</i>' +
        (data.FIELD_NUMBER ? '(' + data.FIELD_NUMBER + ')' : ''),
        data.FIELD_YEAR_PERIOD,
        data.FIELD_NUMBER,
    ]
}

const SECTION_YEAR_AND_NUMBER__false = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "section-2-col",
    title: null,
    keyName: "SECTION_YEAR_AND_NUMBER__false",
    fields: [
        {
            field: FIELD_YEAR_PERIOD,
            required: false
        },
        {
            field: FIELD_NUMBER,
            required: false
        },
    ],
    render: SECTION_YEAR_AND_NUMBER.render
}



// ----------------------------------------------------------------

const SECTION_NODE_PIECE = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "section-2-col",
    title: null,
    keyName: "SECTION_NODE_PIECE",
    fields: [
        {
            field: FIELD_NODETYPE,
            required: false
        },
        {
            field: FIELD_WORK_NUMBER,
            required: false
        }
    ],
    render: function (data) {
        return [data.FIELD_NODETYPE, data.FIELD_WORK_NUMBER]
    }
}

const SECTION_SERIE = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "section-2-col",
    title: null,
    keyName: "SECTION_SERIE",
    fields: [
        {
            field: FIELD_SEASON_NR,
            required: true
        },
        {
            field: FIELD_EPISODE_NR,
            required: true
        },
    ],
    render: data => '(Sæson ' + data.FIELD_SEASON_NR + ', Episode ' + data.FIELD_EPISODE_NR + ')'
}

const SECTION_NAME_OF_PODCAST = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "",
    title: null,
    keyName: "SECTION_NAME_OF_PODCAST",
    fields: [
        {
            field: FIELD_NAME_PODCAST,
            required: true
        }
    ],
    checkboxes: [],
    render: data => data.FIELD_NAME_PODCAST
}

const SECTION_TYPE_OF_RECORDINGS = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "",
    title: "Type",
    keyName: "SECTION_TYPE_OF_RECORDINGS",
    fields: [
        {
            field: FIELD_TYPE_OF_RECORDINGS,
            required: true
        }
    ],
    checkboxes: [],
    render: data => data.FIELD_TYPE_OF_RECORDINGS
}

const SECTION_LAW_NAME = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "",
    title: null,
    keyName: "SECTION_LAW_NAME",
    fields: [
        {
            field: FIELD_LAW_NAME,
            required: true
        }
    ],
    checkboxes: [],
    render: data => data.FIELD_LAW_NAME
}

const SECTION_LAW_ALIAS = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "",
    title: null,
    keyName: "SECTION_LAW_ALIAS",
    fields: [
        {
            field: FIELD_LAW_ALIAS,
            required: false
        }
    ],
    checkboxes: [],
    render: data => data.FIELD_LAW_ALIAS
}

const SECTION_LAW_DOCUMENT_TYPE = {
    componentType: COMPONENT_TYPES.INPUT_DROPDOWN,
    className: "",
    title: null,
    keyName: "SECTION_LAW_DOCUMENT_TYPE",
    fields: FIELD_LAW_DOCUMENT_TYPE,
    render: data => data.value,
}

const SECTION_LAW_DOCUMENT_NUMBER = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "",
    title: null,
    keyName: "SECTION_LAW_DOCUMENT_NUMBER",
    fields: [
        {
            field: FIELD_LAW_DOCUMENT_NUMBER,
            required: true
        }
    ],
    render: data => data.FIELD_LAW_DOCUMENT_NUMBER,
}

const SECTION_LAW_SIGNATURE_DATE = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "section-3-col",
    title: "Dato for underskrift / vedtagelse",
    keyName: "SECTION_LAW_SIGNATURE_DATE",
    fields: [
        {
            field: FIELD_LAW_SIGNATURE_DAY,
            required: false
        },
        {
            field: FIELD_LAW_SIGNATURE_MONTH,
            required: false
        },
        {
            field: FIELD_LAW_SIGNATURE_YEAR,
            required: false
        }
    ],
    render: data => {
        return {
            day: data.FIELD_LAW_SIGNATURE_DAY,
            month: data.FIELD_LAW_SIGNATURE_MONTH,
            year: data.FIELD_LAW_SIGNATURE_YEAR,
        }
    }
}

const SECTION_LAW_CHAPTER_PARAGRAPH = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "section-2-col",
    title: null,
    keyName: "SECTION_LAW_CHAPTER_PARAGRAPH",
    fields: [
        {
            field: FIELD_LAW_CHAPTER_NUMBER,
            required: false
        },
        {
            field: FIELD_LAW_PARAGRAPH_NUMBER,
            required: false
        }
    ],
    render: data => {
        return {
            chapter: data.FIELD_LAW_CHAPTER_NUMBER,
            paragraph: data.FIELD_LAW_PARAGRAPH_NUMBER
        }
    }
}

const SECTION_LAW_CHAPTER_PARAGRAPH_PAGE = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "section-3-col",
    title: null,
    keyName: "SECTION_LAW_CHAPTER_PARAGRAPH_PAGE",
    fields: [
        {
            field: FIELD_LAW_CHAPTER_NUMBER,
            required: false
        },
        {
            field: FIELD_LAW_PARAGRAPH_NUMBER,
            required: false
        },
        {
            field: FIELD_LAW_PAGE_NUMBER,
            required: false
        }
    ],
    render: data => {
        return {
            chapter: data.FIELD_LAW_CHAPTER_NUMBER,
            paragraph: data.FIELD_LAW_PARAGRAPH_NUMBER,
            page: data.FIELD_LAW_PAGE_NUMBER
        }
    }
}

const SECTION_LAW_RELEASE_YEAR = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "",
    title: null,
    keyName: "SECTION_LAW_RELEASE_YEAR",
    fields: [
        {
            field: FIELD_LAW_RELEASE_YEAR,
            required: true
        }
    ],
    render: data => data.FIELD_LAW_RELEASE_YEAR,
}

const SECTION_LAW_MEDIA_RELEASE_YEAR = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "section-2-col",
    title: null,
    keyName: "SECTION_LAW_MEDIA_RELEASE_YEAR",
    fields: [
        {
            field: FIELD_LAW_PUBLISHING_MEDIA,
            required: false
        },
        {
            field: FIELD_LAW_RELEASE_YEAR,
            required: true
        }
    ],
    render: data => {
        return {
            year: data.FIELD_LAW_RELEASE_YEAR,
            publisher: data.FIELD_LAW_PUBLISHING_MEDIA
        }
    },
}

const SECTION_LAW_URL = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "",
    title: null,
    keyName: "SECTION_LAW_URL",
    fields: [
        {
            field: FIELD_LAW_URL,
            required: true
        }
    ],
    render: data => data.FIELD_LAW_URL,
}

const SECTION_LAW_MEDIA_DEPARTMENT = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "section-2-col",
    title: null,
    keyName: "SECTION_LAW_MEDIA_DEPARTMENT",
    fields: [
        {
            field: FIELD_LAW_PUBLISHING_MEDIA,
            required: true
        },
        {
            field: FIELD_LAW_DEPARTMENT,
            required: false
        }
    ],
    render: data => {
        return `${data.FIELD_LAW_PUBLISHING_MEDIA}${data.FIELD_LAW_DEPARTMENT ? `: ${data.FIELD_LAW_DEPARTMENT}` : ""}`
    }
}

const SECTION_COMPANY = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "",
    title: null,
    keyName: "SECTION_COMPANY",
    fields: [
        {
            field: FIELD_COMPANY_BEHIND_AI_SOLUTION,
            required: true
        }
    ],
    render: data => {
        return data.FIELD_COMPANY_BEHIND_AI_SOLUTION;
    }
};

const SECTION_LANGUAGE_MODEL = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "section-2-col",
    title: "Sprogmodel",
    keyName: "SECTION_LANGUAGE_MODEL",
    fields: [
        {
            field: FIELD_NAME_OF_LANGUAGE_MODEL,
            required: true
        },
        {
            field: FIELD_VERSION,
            required: false
        },
        {
            field: FIELD_RELEASE_YEAR,
            required: true
        }
    ],
    render: data => {
        return { name: data.FIELD_NAME_OF_LANGUAGE_MODEL, version: data.FIELD_VERSION, year: data.FIELD_RELEASE_YEAR };
    }
};

const SECTION_DESCRIPTION = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "",
    title: null,
    keyName: "SECTION_DESCRIPTION",
    fields: [
        {
            field: FIELD_DESCRIPTION,
            required: false
        }
    ],
    render: data => {
        return data.FIELD_DESCRIPTION;
    }
};

const SECTION_URL = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: "",
    title: null,
    keyName: "SECTION_URL",
    fields: [
        {
            field: FIELD_URL,
            required: true
        }
    ],
    render: data => {
        return data.FIELD_URL;
    }
};

export const SECTIONS_TYPES = {
    SECTION_ABOUT_INTERVIEW,
    SECTION_ABOUT_REVIEW,
    SECTION_ADDTIONAL_ANNOTATIONS__true,
    SECTION_ADDTIONAL_ANNOTATIONS,
    SECTION_ART_ARTIST,
    SECTION_AUTHOR__alias,
    SECTION_AUTHOR__all_true,
    SECTION_AUTHOR__bookPart_part,
    SECTION_AUTHOR__eBook,
    SECTION_AUTHOR__thesis,
    SECTION_AUTHOR__unknown_anonymous,
    SECTION_COMPANY,
    SECTION_DESCRIBE_FORMAT,
    SECTION_DESCRIPTION,
    SECTION_EDITOR__true,
    SECTION_EDITOR,
    SECTION_EDUCATION_AND_INSTITUTION__name__false,
    SECTION_EDUCATION_AND_INSTITUTION__name__true,
    SECTION_EDUCATION_AND_INSTITUTION,
    SECTION_HOST,
    SECTION_INSTRUCTOR__unknown,
    SECTION_INSTRUCTOR__with_checkbox,
    SECTION_INSTRUCTOR,
    SECTION_LANGUAGE_MODEL,
    SECTION_LAW_ALIAS,
    SECTION_LAW_CHAPTER_PARAGRAPH_PAGE,
    SECTION_LAW_CHAPTER_PARAGRAPH,
    SECTION_LAW_DOCUMENT_NUMBER,
    SECTION_LAW_DOCUMENT_TYPE,
    SECTION_LAW_MEDIA_DEPARTMENT,
    SECTION_LAW_MEDIA_RELEASE_YEAR,
    SECTION_LAW_NAME,
    SECTION_LAW_RELEASE_YEAR,
    SECTION_LAW_SIGNATURE_DATE,
    SECTION_LAW_URL,
    SECTION_LOCALIZATION_DATE,
    SECTION_MATERIAL_ID__all_true,
    SECTION_MATERIAL_ID__false,
    SECTION_MATERIAL_ID__url_false,
    SECTION_MATERIAL_ID__url_true,
    SECTION_MATERIAL_ID_AND_DOI__publisher__true,
    SECTION_MATERIAL_ID_AND_DOI,
    SECTION_MATERIAL_ID,
    SECTION_MOVIE_PRODUCTION__name__false,
    SECTION_MOVIE_PRODUCTION,
    SECTION_MUSIC_ALBUM,
    SECTION_MUSIC_ARTIST__true,
    SECTION_MUSIC_ARTIST,
    SECTION_MUSIC_COMPOSER,
    SECTION_MUSIC_RECORD__name__false,
    SECTION_MUSIC_RECORD,
    SECTION_MUSIC_TITLE,
    SECTION_MUSIC_YEAR__copyright_true,
    SECTION_MUSIC_YEAR,
    SECTION_NAME_OF_NEWSPAPER,
    SECTION_NAME_OF_PODCAST,
    SECTION_NAME_OF_SECTION_OR_APPENDIX,
    SECTION_NODE_PIECE,
    SECTION_PAGE_NR__list,
    SECTION_PAGE_NR,
    SECTION_PART_TITLE__bookPart,
    SECTION_PHYSICAL_LOCATION,
    SECTION_PRODUCER__false,
    SECTION_PRODUCER_host_false,
    SECTION_PRODUCER,
    SECTION_PRODUCTION_YEAR,
    SECTION_PROGRAM_PRODUCTION,
    SECTION_PROGRAM_SCRIPT_WRITER,
    SECTION_PUBLICATION_DATE,
    SECTION_PUBLISHER__all_false,
    SECTION_PUBLISHER__eBook,
    SECTION_PUBLISHER__name__false,
    SECTION_PUBLISHER__name,
    SECTION_PUBLISHER__thesis,
    SECTION_PUBLISHER_EDITOR,
    SECTION_PUBLISHER_PERSONS__name,
    SECTION_PUBLISHER_PERSONS,
    SECTION_PUBLISHER,
    SECTION_RELEASE_DATE__true,
    SECTION_RELEASE_DATE__year__true,
    SECTION_RELEASE_DATE,
    SECTION_REPORT,
    SECTION_SERIE,
    SECTION_THESIS_TYPES,
    SECTION_TITLE__journal,
    SECTION_TITLE__movie,
    SECTION_TITLE_ORIGINAL_LANGUAGE,
    SECTION_TITLE_serie,
    SECTION_TITLE_title,
    SECTION_TITLE,
    SECTION_TYPE_OF_ART,
    SECTION_TYPE_OF_RECORDINGS,
    SECTION_URL,
    SECTION_VERSION__edition_release,
    SECTION_VERSION__release_year,
    SECTION_VERSION__releaseyear_orginalyear,
    SECTION_VERSION,
    SECTION_YEAR_AND_NUMBER__false,
    SECTION_YEAR_AND_NUMBER,
}
