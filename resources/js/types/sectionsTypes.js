import React from 'react'

import { COMPONENT_TYPES } from './inputTypes'
import { INPUT_FIELD_TYPES } from './inputFieldTypes'


const {
    FIELD_ORIGINAL_YEAR,
    FIELD_PUBLICATION_DAY,
    FIELD_PUBLICATION_MONTH,
    FIELD_PUBLICATION_YEAR,
    FIELD_PUBLICATION_YEAR_RELEASE,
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
    FIELD_SERIE_TITLE,
    FIELD_DOI,
    FIELD_URL_OR_DB,
    FIELD_EDUCATION_AND_INSTITUTION_CITY,
    FIELD_EDUCATION_AND_INSTITUTION_COUNTRY,
    FIELD_EDUCATION_AND_INSTITUTION_NAME,
    FIELD_ADDITIONAL_ANNOTATIONS,
    FIELD_AUTHOR_FIRST_NAME,
    FIELD_AUTHOR_LAST_NAME,
    FIELD_AUTHOR_ALIAS,
    FIELD_AUTHOR_UNKNOWN,
    FIELD_AUTHOR_UNKNOWN_PART,
    FIELD_AUTHOR_ANONYMOUS,
    FIELD_AUTHOR_ANONYMOUS_PART,
    FIELD_AUTHOR_EDITOR,
    FIELD_EDITOR_FIRST_NAME,
    FIELD_EDITOR_LAST_NAME,
    FIELD_NAME_SECTION_OR_APPENDIX,
    FIELD_NAME_NEWSPAPER,
    FIELD_MOVIE_PRODUCTION_NAME,
    FIELD_MOVIE_PRODUCTION_CITY,
    FIELD_MOVIE_PRODUCTION_COUNTRY,
    FIELD_MOVIE_INSTRUCTOR_IS_PRODUCER,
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
                    <div key={section.keyName} className={`${className}`}>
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
    ],
    checkboxes: []
}

const SECTION_AUTHOR__bookPart_fullBook = {
    ...SECTION_AUTHOR__base,
    keyName: "SECTION_AUTHOR__bookPart_fullBook",
    title: "Forfatter til bog",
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
            field: FIELD_PUBLICATION_YEAR_RELEASE,
            required: true
        },
        {
            field: FIELD_ORIGINAL_YEAR,
            required: false
        }
    ]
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
    ]
}

const SECTION_VERSION__release_year = {
    ...SECTION_VERSION__base,
    className: ``,
    keyName: "SECTION_VERSION",
    fields: [
        {
            field: FIELD_PUBLICATION_YEAR_RELEASE,
            required: true
        },
    ]
}

// ----------------------------------------------------------------
const SECTION_PUBLISHER__base = {
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-publisher`,
    title: "Forlag"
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
    ]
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
    ]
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
    ]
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
    checkboxes: []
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

const SECTION_MATERIAL_ID__url_false = {
    keyName: "SECTION_MATERIAL_ID__url_false",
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

const SECTION_MATERIAL_ID__url_true = {
    keyName: "SECTION_MATERIAL_ID__url_true",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-material-id`,
    title: "MANGLER",
    fields: [
        {
            field: FIELD_URL_OR_DB,
            required: true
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

// MISSING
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

const SECTION_NAME_OF_SECTION_OR_APPENDIX = {
    keyName: "SECTION_NAME_OF_SECTION_OR_APPENDIX",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-section-or-appendix`,
    title: "MANGLER",
    fields: [
        {
            field: FIELD_NAME_SECTION_OR_APPENDIX,
            required: false
        },
    ]
}

const SECTION_NAME_OF_NEWSPAPER = {
    keyName: "SECTION_NAME_OF_NEWSPAPER",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-newspaper`,
    title: "MANGLER",
    fields: [
        {
            field: FIELD_NAME_NEWSPAPER,
            required: false
        },
    ]
}


// ----------------------------------------------------------------


const SECTION_RELEASEDATE = {
    keyName: "SECTION_RELEASEDATE",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-release-date`,
    title: "Udgivelsesår",
    fields: [
        {
            field: FIELD_PUBLICATION_DAY,
            required: false
        },
        {
            field: FIELD_PUBLICATION_MONTH,
            required: false
        },
        {
            field: FIELD_PUBLICATION_YEAR,
            required: false
        },
    ]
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
    ]
}


// ----------------------------------------------------------------

const SECTION_ADDTIONAL_ANNOTATIONS = {
    keyName: "SECTION_ADDTIONAL_ANNOTATIONS",
    componentType: COMPONENT_TYPES.INPUT_FIELD,
    className: `section-1-col`,
    title: "MANGLER",
    fields: [
        {
            field: FIELD_ADDITIONAL_ANNOTATIONS,
            required: false
        }
    ]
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
        FIELD_MOVIE_INSTRUCTOR_IS_PRODUCER
    ]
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
    checkboxes: []
}


// ----------------------------------------------------------------


export const SECTIONS_TYPES = {
    SECTION_AUTHOR__book,
    SECTION_AUTHOR__eBook,
    SECTION_AUTHOR__thesis,
    SECTION_AUTHOR__bookPart_fullBook,
    SECTION_AUTHOR__bookPart_part,
    SECTION_AUTHOR__website,
    SECTION_VERSION__book,
    SECTION_VERSION,
    SECTION_VERSION__release_year,
    SECTION_EDITOR,
    SECTION_TITLE,
    SECTION_TITLE__movie,
    SECTION_PART_TITLE__bookPart,
    SECTION_PUBLISHER,
    SECTION_PUBLISHER__eBook,
    SECTION_PUBLISHER__thesis,
    SECTION_MATERIAL_ID,
    SECTION_MATERIAL_ID__url_false,
    SECTION_MATERIAL_ID__url_true,
    SECTION_PAGE_NR,
    SECTION_PAGE_NR__list,
    SECTION_EDUCATION_AND_INSTITUTION,
    SECTION_NAME_OF_SECTION_OR_APPENDIX,
    SECTION_NAME_OF_NEWSPAPER,
    SECTION_RELEASEDATE,
    SECTION_ADDTIONAL_ANNOTATIONS,
    SECTION_MOVIE_PRODUCTION,
    SECTION_INSTRUCTOR,
    SECTION_PRODUCER,
}

