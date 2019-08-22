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
    FIELD_EDUCATION_AND_INSTITUTION,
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
                <div key={section.keyName} className={`section-container ${className}`}>
                    <SectionComponent
                        section={section}
                        onStateUpdate={onStateChange}
                        initialState={initialCitationState[section.keyName]}
                    />
                </div>
            )
        })
    )
}


// ----------------------------------------------------------------

const SECTION_AUTHOR__base = {
    componentType: COMPONENT_TYPES.INPUT_LIST,
    className: "section-author",
    title: "Forfatter"
}

const SECTION_AUTHOR__book = {
    ...SECTION_AUTHOR__base,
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
    ]
}

const SECTION_AUTHOR__eBook = {
    ...SECTION_AUTHOR__base,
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
    ]
}

const SECTION_AUTHOR__bookPart_fullBook = {
    ...SECTION_AUTHOR__base,
    keyName: "SECTION_AUTHOR__bookPart_fullBook",
    fields: [
        {
            field: FIELD_AUTHOR_FIRST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_LAST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_ALIAS
        }
    ],
    checkboxes: [
        FIELD_AUTHOR_ANONYMOUS,
        FIELD_AUTHOR_UNKNOWN,
        FIELD_AUTHOR_EDITOR
    ]
}

const SECTION_AUTHOR__eBookPart_fullBook = {
    ...SECTION_AUTHOR__base,
    keyName: "SECTION_AUTHOR__eBookPart_fullBook",
    fields: [
        {
            field: FIELD_AUTHOR_FIRST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_LAST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_ALIAS
        }
    ],
    checkboxes: [
        FIELD_AUTHOR_ANONYMOUS,
        FIELD_AUTHOR_UNKNOWN,
        FIELD_AUTHOR_EDITOR
    ]
}

const SECTION_AUTHOR__bookPart_part = {
    ...SECTION_AUTHOR__base,
    keyName: "SECTION_AUTHOR__bookPart_part",
    fields: [
        {
            field: FIELD_AUTHOR_FIRST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_LAST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_ALIAS
        }
    ],
    checkboxes: [
        FIELD_AUTHOR_UNKNOWN_PART,
        FIELD_AUTHOR_ANONYMOUS_PART
    ]
}

const SECTION_AUTHOR__eBookPart_part = {
    ...SECTION_AUTHOR__base,
    keyName: "SECTION_AUTHOR__eBookPart_part",
    fields: [
        {
            field: FIELD_AUTHOR_FIRST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_LAST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_ALIAS
        }
    ],
    checkboxes: [
        FIELD_AUTHOR_UNKNOWN_PART,
        FIELD_AUTHOR_ANONYMOUS_PART
    ]
}

const SECTION_AUTHOR__website = {
    ...SECTION_AUTHOR__base,
    keyName: "SECTION_AUTHOR__website",
    fields: [
        {
            field: FIELD_AUTHOR_FIRST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_LAST_NAME,
            required: true
        },
        {
            field: FIELD_AUTHOR_ALIAS
        }
    ],
    checkboxes: [
        FIELD_AUTHOR_UNKNOWN_PART,
        FIELD_AUTHOR_ANONYMOUS_PART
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

const SECTION_VERSION__book = {
    keyName: "SECTION_VERSION",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-version`,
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
    ]
}

const SECTION_VERSION = {
    keyName: "SECTION_VERSION",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-version`,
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
    keyName: "SECTION_VERSION",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-version`,
    fields: [
        {
            field: FIELD_PUBLICATION_YEAR,
            required: true
        },
    ]
}

// ----------------------------------------------------------------

const SECTION_PUBLISHER = {
    keyName: "SECTION_PUBLISHER",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-publisher`,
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
    ]
}

const SECTION_PUBLISHER__eBook = {
    keyName: "SECTION_PUBLISHER__eBook",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-publisher`,
    fields: [
        {
            field: FIELD_PUBLISHER_NAME,
            required: false
        },
    ]
}

const SECTION_PUBLISHER__thesis = {
    keyName: "SECTION_PUBLISHER__thesis",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-publisher`,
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

const SECTION_TITLE = {
    keyName: "SECTION_TITLE",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-title`,
    fields: [
        {
            field: FIELD_SOURCE_TITLE,
            required: true
        },
        {
            field: FIELD_UNDER_TITLE,
            required: false
        }
    ]
}

// ----------------------------------------------------------------

const SECTION_MATERIAL_ID = {
    keyName: "SECTION_MATERIAL_ID",
    componentType: COMPONENT_TYPES.INPUT_TOGGLE_FIELD,
    className: `section-material-id`,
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
    SECTION_PUBLISHER,
    SECTION_PUBLISHER__eBook,
    SECTION_PUBLISHER__thesis,
    SECTION_MATERIAL_ID
}
