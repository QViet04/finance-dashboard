import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RiskProfile } from "@/lib/types";
import { formatPercentage } from "@/lib/finance-utils";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Activity, AlertTriangle, ShieldCheck } from "lucide-react";

interface RiskVisualizationProps {
    data: RiskProfile;
}

export function RiskVisualization({ data }: RiskVisualizationProps) {
    const getRiskIcon = (level: string) => {
        switch (level) {
            case 'Low': return <ShieldCheck className="h-5 w-5 mr-1" />;
            case 'Medium': return <TrendingUp className="h-5 w-5 mr-1" />;
            case 'High': return <Activity className="h-5 w-5 mr-1" />;
            case 'Extreme': return <AlertTriangle className="h-5 w-5 mr-1" />;
            default: return null;
        }
    };

    return (
        <Card className="h-full border-l-4" style={{ borderLeftColor: getRiskColor(data.riskLevel) }}>
            <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                    <CardTitle className="text-xl">{data.name}</CardTitle>
                    <Badge variant={data.riskLevel === 'Low' ? "secondary" : "destructive"} className="text-nowrap capitalize">
                        {getRiskIcon(data.riskLevel)} {data.riskLevel} Risk
                    </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{data.description}</p>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-2 gap-4 mt-4">
                    <div className="bg-secondary/20 p-3 rounded-lg">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Annual Return</p>
                        <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                            {formatPercentage(data.expectedReturn)}
                        </p>
                    </div>
                    <div className="bg-secondary/20 p-3 rounded-lg">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Volatility</p>
                        <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                            {formatPercentage(data.volatility)}
                        </p>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

function getRiskColor(level: string) {
    switch (level) {
        case 'Low': return '#10b981'; // emerald-500
        case 'Medium': return '#6366f1'; // indigo-500
        case 'High': return '#f59e0b'; // amber-500
        case 'Extreme': return '#ef4444'; // red-500
        default: return '#6b7280';
    }
}
