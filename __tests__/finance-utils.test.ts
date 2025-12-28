import { calculateProjections } from '../src/lib/finance-utils';

describe('calculateProjections', () => {
    it('correctly returns initial point at year 0', () => {
        const result = calculateProjections(1000, 0, 0.05, 10);
        expect(result[0]).toEqual({
            year: 0,
            amount: 1000,
            totalInvested: 1000
        });
    });

    it('correctly calculates 1 year with no contribution', () => {
        // 1000 at 10% annual (approx)
        const result = calculateProjections(1000, 0, 0.10, 1);
        expect(result).toHaveLength(2); // Year 0 and Year 1

        // Formula: A = P(1 + r/n)^(nt)
        // 1000 * (1 + 0.10/12)^(12*1) = 1104.71
        expect(result[1].amount).toBeGreaterThan(1100);
        expect(result[1].amount).toBeLessThan(1106);
    });

    it('correctly calculates 1 year with contribution', () => {
        // 0 initial, 100 monthly, 0% interest
        const result = calculateProjections(0, 100, 0, 1);
        expect(result[1].totalInvested).toBe(1200);
        expect(result[1].amount).toBe(1200);
    });

    it('handles projected growth correctly over time', () => {
        // 10000 initial, 500 monthly, 5% annual, 10 years
        const result = calculateProjections(10000, 500, 0.05, 10);
        expect(result).toHaveLength(11);
        expect(result[10].year).toBe(10);
        expect(result[10].amount).toBeGreaterThan(result[0].amount);
        expect(result[10].totalInvested).toBe(10000 + (500 * 12 * 10));
    });
});
