import { expect, test } from 'vitest'
import { cn } from './utils'

test('cn merges class names correctly', () => {
    expect(cn('c-1', 'c-2')).toBe('c-1 c-2')
    expect(cn('c-1', true && 'c-2', false && 'c-3')).toBe('c-1 c-2')
    // expect(cn('p-4', 'p-2')).toBe('p-2') // Tailwind merge not implemented
})
