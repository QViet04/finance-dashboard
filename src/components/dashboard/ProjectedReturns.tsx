"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ProjectionPoint } from "@/lib/types";
import { formatCurrency } from "@/lib/finance-utils";

interface ProjectedReturnsProps {
    data: ProjectionPoint[];
}

export function ProjectedReturns({ data }: ProjectedReturnsProps) {
    const finalAmount = data[data.length - 1]?.amount || 0;
    const totalInvested = data[data.length - 1]?.totalInvested || 0;
    const totalGain = finalAmount - totalInvested;

    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle>Projected Returns</CardTitle>
                <CardDescription>
                    Growth over {data.length - 1} years
                </CardDescription>
                <div className="flex gap-6 mt-2">
                    <div>
                        <span className="text-xs text-muted-foreground block">Total Value</span>
                        <span className="text-2xl font-bold text-primary">{formatCurrency(finalAmount)}</span>
                    </div>
                    <div>
                        <span className="text-xs text-muted-foreground block">Total Gain</span>
                        <span className="text-2xl font-bold text-green-500">+{formatCurrency(totalGain)}</span>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                            data={data}
                            margin={{
                                top: 10,
                                right: 30,
                                left: 0,
                                bottom: 0,
                            }}
                        >
                            <defs>
                                <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                            <XAxis
                                dataKey="year"
                                label={{ value: 'Years', position: 'insideBottomRight', offset: -5 }}
                                stroke="hsl(var(--muted-foreground))"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                            />
                            <YAxis
                                tickFormatter={(value) => `$${value / 1000}k`}
                                stroke="hsl(var(--muted-foreground))"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                            />
                            <Tooltip
                                formatter={(value: any) => formatCurrency(Number(value))}
                                labelFormatter={(label) => `Year ${label}`}
                                contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', backgroundColor: 'hsl(var(--background))' }}
                            />
                            <Area
                                type="monotone"
                                dataKey="amount"
                                stroke="hsl(var(--primary))"
                                fillOpacity={1}
                                fill="url(#colorAmount)"
                                name="Portfolio Value"
                            />
                            <Area
                                type="monotone"
                                dataKey="totalInvested"
                                stroke="hsl(var(--muted-foreground))"
                                strokeDasharray="3 3"
                                fill="none"
                                name="Principal"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
