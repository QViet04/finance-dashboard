"use client";

import React, { useState, useMemo } from 'react';
import { RiskProfile } from "@/lib/types";
import { RISK_PROFILES } from "@/lib/constants";
import { calculateProjections } from "@/lib/finance-utils";
import { RiskVisualization } from "@/components/dashboard/RiskVisualization";
import { TimeHorizonSlider } from "@/components/dashboard/TimeHorizonSlider";
import { ProjectedReturns } from "@/components/dashboard/ProjectedReturns";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface RiskDashboardContentProps {
    profileId: string;
}

export function RiskDashboardContent({ profileId }: RiskDashboardContentProps) {
    const profile = RISK_PROFILES[profileId];
    const [years, setYears] = useState(10);
    const [initialAmount, setInitialAmount] = useState(10000);
    const [monthlyContribution, setMonthlyContribution] = useState(500);

    const projections = useMemo(() => {
        if (!profile) return [];
        return calculateProjections(
            initialAmount,
            monthlyContribution,
            profile.expectedReturn,
            years
        );
    }, [initialAmount, monthlyContribution, profile?.expectedReturn, years]);

    if (!profile) return <div>Profile not found</div>;

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row gap-6">
                <div className="md:w-1/3 space-y-6">
                    <RiskVisualization data={profile} />

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Simulation Inputs</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-2">
                                <Label htmlFor="initial-amount">Initial Investment ($)</Label>
                                <Input
                                    id="initial-amount"
                                    type="number"
                                    min="0"
                                    value={initialAmount}
                                    onChange={(e) => setInitialAmount(Number(e.target.value))}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="monthly-contribution">Monthly Contribution ($)</Label>
                                <Input
                                    id="monthly-contribution"
                                    type="number"
                                    min="0"
                                    value={monthlyContribution}
                                    onChange={(e) => setMonthlyContribution(Number(e.target.value))}
                                />
                            </div>
                            <TimeHorizonSlider value={years} onValueChange={setYears} />
                        </CardContent>
                    </Card>
                </div>

                <div className="md:w-2/3">
                    <ProjectedReturns data={projections} />
                </div>
            </div>
        </div>
    );
}