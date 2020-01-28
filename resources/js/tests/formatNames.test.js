
import { formatNames } from '../types/sectionsTypes'

describe('formatNames', () => {
    const data = [
        {
            first: 'I',
            last: 'Hansen',
        },
        {
            first: 'B',
            last: 'Olsen',
        },
    ]

    it('formats names normally', () => {
        expect(formatNames(data, ['last', 'first'], ', ', 1)).toEqual(['Hansen, I.', 'Olsen, B.'])
    })

    it('formats names alternatively', () => {
        expect(formatNames(data, ['first', 'last'], ' ', 0)).toEqual(['I. Hansen', 'B. Olsen'])
    })

    it('returns undefined on no names', () => {
        expect(formatNames([{first: '', last: ''}], ['first', 'last'], ' ', 0)).toEqual(undefined)
        expect(formatNames([{first: '', last: ''}, {first: '', last: ''}, {first: '', last: ''}], ['first', 'last'], ' ', 0)).toEqual(undefined)
    })

    it('skips empty names', () => {
        const data = [
            {
                first: '',
                last: '',
            },
            {
                first: 'I',
                last: 'Hansen',
            },
            {
                first: '',
                last: '',
            },
            {
                first: 'B',
                last: 'Olsen',
            },
        ]

        expect(formatNames(data, ['first', 'last'], ' ', 0)).toEqual(['I. Hansen', 'B. Olsen'])
    })


})
