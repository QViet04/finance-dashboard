import { ProjectionPoint } from './types';

/**
 * Calculates compound interest projections over a number of years.
 * Assumes monthly compounding and contributions.
 */
export function calculateProjections(
    initialAmount: number,
    monthlyContribution: number,
    annualReturn: number,
    years: number
): ProjectionPoint[] {
    const data: ProjectionPoint[] = [];
    let currentAmount = initialAmount;
    let totalInvested = initialAmount;

    // Year 0 (Start)
    data.push({
        year: 0,
        amount: initialAmount,
        totalInvested: initialAmount
    });

    const monthlyRate = annualReturn / 12;

    for (let y = 1; y <= years; y++) {
        for (let m = 0; m < 12; m++) {
            // Apply interest first, then add contribution (end of month)
            currentAmount = currentAmount * (1 + monthlyRate) + monthlyContribution;
            totalInvested += monthlyContribution;
        }
        data.push({
            year: y,
            amount: Math.round(currentAmount),
            totalInvested: Math.round(totalInvested),
        });
    }
    return data;
}

export const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
    }).format(value);
};

export const formatPercentage = (value: number) => {
    return new Intl.NumberFormat('en-US', {
        style: 'percent',
        minimumFractionDigits: 1,
        maximumFractionDigits: 2,
    }).format(value);
};
