import { RiskProfile } from './types';

export const RISK_PROFILES: Record<string, RiskProfile> = {
    savings: {
        id: 'savings',
        name: 'High-Yield Savings',
        description: 'Safe and liquid, but lower returns. Ideal for emergency funds.',
        riskLevel: 'Low',
        volatility: 0.01,
        expectedReturn: 0.045, // 4.5% APY
        color: 'bg-emerald-500',
    },
    bonds: {
        id: 'bonds',
        name: 'Government Bonds',
        description: 'Steady income with moderate stability. Good for capital preservation.',
        riskLevel: 'Low',
        volatility: 0.05,
        expectedReturn: 0.055, // 5.5% Yield
        color: 'bg-blue-500',
    },
    indexFunds: {
        id: 'index-funds',
        name: 'S&P 500 Index Fund',
        description: 'Broad market exposure with long-term growth potential.',
        riskLevel: 'Medium',
        volatility: 0.15,
        expectedReturn: 0.10, // Historical average ~10%
        color: 'bg-indigo-500',
    },
    crypto: {
        id: 'crypto',
        name: 'Cryptocurrency Portfolio',
        description: 'High potential returns with extreme volatility. Speculative asset.',
        riskLevel: 'Extreme',
        volatility: 0.80,
        expectedReturn: 0.25, // Highly speculative
        color: 'bg-purple-500',
    },
};
