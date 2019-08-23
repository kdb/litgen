import React from 'react'

import { COMPONENT_TYPES } from './inputTypes'
import { INPUT_FIELD_TYPES } from './inputFieldTypes'


const {
    FIELD_ORIGINAL_YEAR,
    FIELD_PUBLICATION_DATE,
    FIELD_PUBLICATION_YEAR,
    FIELD_PUBLICATION_EDITION,
    FIELD_PUBLICATION_SERIE,
    FIELD_PUBLISHER_NAME,
    FIELD_PUBLISHER_COUNTRY,
    FIELD_PUBLISHER_CITY,
    FIELD_PAGENR_FROM,
    FIELD_PAGENR_TO,
    FIELD_SOURCE_TITLE,
    FIELD_UNDER_TITLE,
    FIELD_PART_TITLE,
    FIELD_DOI,
    FIELD_URL_OR_DB,
    FIELD_EDUCATION_AND_INSTITUTION_CITY,
    FIELD_EDUCATION_AND_INSTITUTION_COUNTRY,
    FIELD_EDUCATION_AND_INSTITUTION_NAME,
    FIELD_ADDTIONAL_ANNOTATIONS,
    FIELD_AUTHOR_FIRST_NAME,
    FIELD_AUTHOR_LAST_NAME,
    FIELD_AUTHOR_ALIAS,
    FIELD_AUTHOR_UNKNOWN,
    FIELD_AUTHOR_UNKNOWN_PART,
    FIELD_AUTHOR_ANONYMOUS,
    FIELD_AUTHOR_ANONYMOUS_PART,
    FIELD_AUTHOR_EDITOR,
    FIELD_EDITOR_FIRST_NAME,
    FIELD_EDITOR_LAST_NAME
} = INPUT_FIELD_TYPES

export const Sections = (props) => {
    const { onStateUpdate, initialCitationState, citationType } = props

    return (
        citationType.sections.map(section => {
            const { componentType, className } = section
            const SectionComponent = componentType

            const onStateChange = (state) => {
                onStateUpdate({[section.keyName]: state})
            }

            return (
                <div className="section-container" key={section.keyName}>
                    <h3>{section.title}</h3>
                    <div key={section.keyName} className={`${className} test-${section.keyName}`}>
                        <SectionComponent
                            section={section}
                            onStateUpdate={onStateChange}
                            initialState={initialCitationState[section.keyName]}
                        />
                    </div>
                </div>

            )
        })
    )
}


// ----------------------------------------------------------------

const SECTION_AUTHOR__base = {
    componentType: COMPONENT_TYPES.INPUT_LIST,
    className: "section-author",
}

const SECTION_AUTHOR__book = {
    ...SECTION_AUTHOR__base,
    title: "Forfatter til bog",
    keyName: "SECTION_AUTHOR__book",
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
    render: function (data) {
        console.log(data)
        if (data.checkboxes.FIELD_AUTHOR_ANONYMOUS) {
            return "Anonym"
        }
        else if (data.inputrows.length == 1) {
            return data.inputrows[0].FIELD_AUTHOR_LAST_NAME + ', ' + data.inputrows[0].FIELD_AUTHOR_FIRST_NAME;
        }
        else if (data.inputrows.length > 1) {
            const authors = data.inputrows.map(author => {
                return author.FIELD_AUTHOR_LAST_NAME + ', ' + author.FIELD_AUTHOR_FIRST_NAME;
            }),
                  lastAuthor = authors.pop()
            return authors.join(', ') + ', & ' + lastAuthor
        }
    }
}

const SECTION_AUTHOR__eBook = {
    ...SECTION_AUTHOR__base,
    title: "Forfatter til E-bog",
    keyName: "SECTION_AUTHOR__eBook",
    fields: [
        {
            field: FIELD_AUTHOR_FIRST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_LAST_NAME,
            required: true
        }
    ],
    checkboxes: [
        FIELD_AUTHOR_ANONYMOUS,
        FIELD_AUTHOR_UNKNOWN,
        FIELD_AUTHOR_EDITOR,
        FIELD_AUTHOR_ALIAS
    ]
}

const SECTION_AUTHOR__thesis = {
    ...SECTION_AUTHOR__base,
    title: "Forfatter til afhandling",
    keyName: "SECTION_AUTHOR__thesis",
    fields: [
        {
            field: FIELD_AUTHOR_FIRST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_LAST_NAME,
            required: true
        }
    ],
    checkboxes: []
}

const SECTION_AUTHOR__bookPart_fullBook = {
    ...SECTION_AUTHOR__base,
    title: "Forfatter til bog",
    keyName: "SECTION_AUTHOR__bookPart_fullBook",
    fields: [
        {
            field: FIELD_AUTHOR_FIRST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_LAST_NAME,
            required: true
        }
    ],
    checkboxes: [
        FIELD_AUTHOR_ANONYMOUS,
        FIELD_AUTHOR_UNKNOWN,
        FIELD_AUTHOR_EDITOR,
        FIELD_AUTHOR_ALIAS
    ]
}

const SECTION_AUTHOR__eBookPart_fullBook = {
    ...SECTION_AUTHOR__base,
    title: "Forfatter til E-bog",
    keyName: "SECTION_AUTHOR__eBookPart_fullBook",
    fields: [
        {
            field: FIELD_AUTHOR_FIRST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_LAST_NAME,
            required: true
        }
    ],
    checkboxes: [
        FIELD_AUTHOR_ANONYMOUS,
        FIELD_AUTHOR_UNKNOWN,
        FIELD_AUTHOR_EDITOR,
        FIELD_AUTHOR_ALIAS
    ]
}

const SECTION_AUTHOR__bookPart_part = {
    ...SECTION_AUTHOR__base,
    title: "Forfatter til del",
    keyName: "SECTION_AUTHOR__bookPart_part",
    fields: [
        {
            field: FIELD_AUTHOR_FIRST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_LAST_NAME,
            required: true
        }
    ],
    checkboxes: [
        FIELD_AUTHOR_UNKNOWN_PART,
        FIELD_AUTHOR_ANONYMOUS_PART,
        FIELD_AUTHOR_ALIAS
    ]
}

const SECTION_AUTHOR__eBookPart_part = {
    ...SECTION_AUTHOR__base,
    title: "Forfatter til del",
    keyName: "SECTION_AUTHOR__eBookPart_part",
    fields: [
        {
            field: FIELD_AUTHOR_FIRST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_LAST_NAME,
            required: true
        }
    ],
    checkboxes: [
        FIELD_AUTHOR_UNKNOWN_PART,
        FIELD_AUTHOR_ANONYMOUS_PART,
        FIELD_AUTHOR_ALIAS
    ]
}

const SECTION_AUTHOR__website = {
    ...SECTION_AUTHOR__base,
    title: "Forfatter til webside",
    keyName: "SECTION_AUTHOR__website",
    fields: [
        {
            field: FIELD_AUTHOR_FIRST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_LAST_NAME,
            required: true
        }
    ],
    checkboxes: [
        FIELD_AUTHOR_UNKNOWN_PART,
        FIELD_AUTHOR_ANONYMOUS_PART,
        FIELD_AUTHOR_ALIAS
    ]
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
    checkboxes: []
}

// ----------------------------------------------------------------

const SECTION_VERSION__base = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-version`,
    title: "MANGLER",
}

const SECTION_VERSION__book = {
    ...SECTION_VERSION__base,
    keyName: "SECTION_VERSION__book",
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
            field: FIELD_PUBLICATION_YEAR,
            required: true
        },
        {
            field: FIELD_ORIGINAL_YEAR,
            required: false
        }
    ],
    render: function (data) {
        return [data.FIELD_PUBLICATION_YEAR, data.FIELD_PUBLICATION_EDITION]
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
            field: FIELD_PUBLICATION_YEAR,
            required: true
        },
        {
            field: FIELD_ORIGINAL_YEAR,
            required: false
        }
    ]
}

const SECTION_VERSION__thesis = {
    ...SECTION_VERSION__base,
    keyName: "SECTION_VERSION__thesis",
    fields: [
        {
            field: FIELD_PUBLICATION_YEAR,
            required: true
        },
    ]
}

// ----------------------------------------------------------------
const SECTION_PUBLISHER__base = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-publisher`,
    title: "MANGLER"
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
        return [data.FIELD_PUBLISHER_NAME, data.FIELD_PUBLISHER_CITY, data.FIELD_PUBLISHER_COUNTRY]
    }

}

const SECTION_PUBLISHER__eBook = {
    ...SECTION_PUBLISHER__base,
    keyName: "SECTION_PUBLISHER__eBook",
    fields: [
        {
            field: FIELD_PUBLISHER_NAME,
            required: false
        },
    ]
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





// ----------------------------------------------------------------

const SECTION_TITLE__base = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-title`,
    title: "MANGLER"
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
        return '<i>' + data.FIELD_SOURCE_TITLE + (data.FIELD_UNDER_TITLE ? ': ' + data.FIELD_UNDER_TITLE : '') + '</i>'
    }
}

const SECTION_PART_TITLE__bookPart = {
    ...SECTION_TITLE__base,
    keyName: "SECTION_TITLE__bookPart",
    fields: [
        {
            field: FIELD_PART_TITLE,
            required: true
        }
    ]
}
// ----------------------------------------------------------------

const SECTION_PAGE_NR = {
    keyName: "SECTION_PAGE_NR",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-pagenr`,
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
    ]
}

// ----------------------------------------------------------------

const SECTION_MATERIAL_ID = {
    keyName: "SECTION_MATERIAL_ID",
    componentType: COMPONENT_TYPES.INPUT_TOGGLE_FIELD,
    className: `section-material-id`,
    title: "MANGLER",
    fields: [
        {
            field: FIELD_DOI,
            required: true
        },
        {
            field: FIELD_URL_OR_DB,
            required: true
        }
    ]
}

const SECTION_MATERIAL_ID__thesis = {
    keyName: "SECTION_MATERIAL_ID",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-material-id`,
    title: "MANGLER",
    fields: [
        {
            field: FIELD_URL_OR_DB,
            required: false
        }
    ]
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
    ]
}

// ----------------------------------------------------------------

const SECTION_THESIS_TYPES = {
    keyName: "SECTION_THESIS_TYPES",
    componentType: COMPONENT_TYPES.INPUT_DROPDOWN,
    className: `section-thesis-types`,
    title: "Type",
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
    ]
}



// ----------------------------------------------------------------


export const SECTIONS_TYPES = {
    SECTION_AUTHOR__book,
    SECTION_AUTHOR__eBook,
    SECTION_AUTHOR__thesis,
    SECTION_AUTHOR__bookPart_fullBook,
    SECTION_AUTHOR__eBookPart_fullBook,
    SECTION_AUTHOR__bookPart_part,
    SECTION_AUTHOR__eBookPart_part,
    SECTION_AUTHOR__website,
    SECTION_VERSION__book,
    SECTION_VERSION,
    SECTION_VERSION__thesis,
    SECTION_EDITOR,
    SECTION_TITLE,
    SECTION_PART_TITLE__bookPart,
    SECTION_PUBLISHER,
    SECTION_PUBLISHER__eBook,
    SECTION_PUBLISHER__thesis,
    SECTION_MATERIAL_ID,
    SECTION_MATERIAL_ID__thesis,
    SECTION_PAGE_NR,
    SECTION_EDUCATION_AND_INSTITUTION
}
