import React from 'react';

import citationTypes, { citationsSort } from '../types/citationTypes'

describe('sorting citations', () => {
    it('sorts authors properly', () => {
        const unsorted = [
            {sortKey: 'Hayvard, D, Firshing, A & Smith, A. (2017)'},
            {sortKey: 'Hayvard, D, Firshing, A & Brown J. (2019)'},
            {sortKey: 'Hansen, S.'},
            {sortKey: 'Hansen, H.'}
        ]
        const sorted = [
            {sortKey: 'Hansen, H.'},
            {sortKey: 'Hansen, S.'},
            {sortKey: 'Hayvard, D, Firshing, A & Brown J. (2019)'},
            {sortKey: 'Hayvard, D, Firshing, A & Smith, A. (2017)'}
        ]
        expect(citationsSort(unsorted)).toEqual(sorted)
    })

    it('sorts simple items', () => {
        const unsorted = [
            {sortKey: 'MCarthy'},
            {sortKey: 'McAllister'},
            {sortKey: 'Mc'},
            {sortKey: 'MacNeil'},
            {sortKey: 'Mac'},
            {sortKey: 'M'}
        ]
        const sorted = [
            {sortKey: 'M'},
            {sortKey: 'Mac'},
            {sortKey: 'MacNeil'},
            {sortKey: 'Mc'},
            {sortKey: 'McAllister'},
            {sortKey: 'MCarthy'}
        ]
        expect(citationsSort(unsorted)).toEqual(sorted)
    })

    it('sorts "nothings" properly', () => {
        const unsorted = [
            {sortKey: 'Larsen-Ledet, A.'},
            {sortKey: 'Larsen, Å'},
            {sortKey: 'Singhy Siddhy, N.'},
            {sortKey: 'Singhy, Y.'}
        ]
        const sorted = [
            {sortKey: 'Larsen, Å'},
            {sortKey: 'Larsen-Ledet, A.'},
            {sortKey: 'Singhy, Y.'},
            {sortKey: 'Singhy Siddhy, N.'}
        ]

        expect(citationsSort(unsorted)).toEqual(sorted)
    })

    it('sorts by year', () => {
        const unsorted = [
            {sortKey: 'Hayvard, D, Firshing, A & Brown J. (2019)'},
            {sortKey: 'Hayvard, D, Firshing, A & Brown J. (2017)'},
            {sortKey: 'Hansen, I (2019)'},
            {sortKey: 'Hansen, I (2014)'},
        ]
        const sorted = [
            {sortKey: 'Hansen, I (2014)'},
            {sortKey: 'Hansen, I (2019)'},
            {sortKey: 'Hayvard, D, Firshing, A & Brown J. (2017)'},
            {sortKey: 'Hayvard, D, Firshing, A & Brown J. (2019)'}
        ]

        expect(citationsSort(unsorted)).toEqual(sorted)
    })

    it('sorts by title', () => {
        const unsorted = [
            {sortKey: 'Jørgensen, A. (1994). Sydhavnsfortællinger'},
            {sortKey: 'Jørgensen, A. (1994). Min barndom'},
            {sortKey: 'Hayvard, D, Firshing, A & Brown J. (2019). How to organize a referencelist'},
            {sortKey: 'Hayvard, D, Firshing, A & Brown J. (2019). Control'}
        ]
        const sorted = [
            {sortKey: 'Hayvard, D, Firshing, A & Brown J. (2019). Control'},
            {sortKey: 'Hayvard, D, Firshing, A & Brown J. (2019). How to organize a referencelist'},
            {sortKey: 'Jørgensen, A. (1994). Min barndom'},
            {sortKey: 'Jørgensen, A. (1994). Sydhavnsfortællinger'}
        ]

        expect(citationsSort(unsorted)).toEqual(sorted)
    })

    it('every citation type with a render function has a sortKey function', () => {
        citationTypes.map(citationType => {
            if (typeof citationType.render == 'function') {
                expect(citationType.type + ': ' + typeof citationType.sortKey).toEqual(citationType.type + ': function')
            }
        })
    })
})
