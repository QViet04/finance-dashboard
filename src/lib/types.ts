export interface RiskProfile {
    id: string;
    name: string;
    description: string;
    riskLevel: 'Low' | 'Medium' | 'High' | 'Extreme';
    volatility: number; // standard deviation or simply a scale factor
    expectedReturn: number; // annual percentage, e.g., 0.07 for 7%
    color: string;
}

export interface ProjectionPoint {
    year: number;
    amount: number;
    totalInvested: number;
}
