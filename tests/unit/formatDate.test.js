import { describe, it, expect } from 'vitest';
import { formatDate } from '../../src/utils/formatDate';

describe('formatDate', () => {

    it('formats a date as YYYY-MM-DD', () => {
        const date = new Date(2026, 11, 3);

        expect(formatDate(date)).toBe('2026-12-03');
    });

    it('adds leading zeros to month and day', () => {
        const date = new Date(2026, 0, 5);

        expect(formatDate(date)).toBe('2026-01-05');
    });

    it('handles the last day of the year', () => {
        const date = new Date(2026, 11, 31);

        expect(formatDate(date)).toBe('2026-12-31');
    });

    it('handles leap year dates', () => {
        const date = new Date(2024, 1, 29);

        expect(formatDate(date)).toBe('2024-02-29');
    });

});