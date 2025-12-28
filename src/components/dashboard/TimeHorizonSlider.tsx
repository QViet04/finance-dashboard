"use client";

import React from 'react';
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";

interface TimeHorizonSliderProps {
    value: number;
    onValueChange: (value: number) => void;
    min?: number;
    max?: number;
}

export function TimeHorizonSlider({
    value,
    onValueChange,
    min = 1,
    max = 30
}: TimeHorizonSliderProps) {
    return (
        <div className="grid gap-4 py-4">
            <div className="flex items-center justify-between">
                <Label htmlFor="time-horizon" className="text-lg font-semibold">
                    Time Horizon
                </Label>
                <span className="text-lg font-bold text-primary">
                    {value} {value === 1 ? 'Year' : 'Years'}
                </span>
            </div>
            <Slider
                id="time-horizon"
                min={min}
                max={max}
                step={1}
                value={[value]}
                onValueChange={(vals) => onValueChange(vals[0])}
                className="cursor-pointer"
                aria-label="Time Horizon Slider"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
                <span>{min} Year</span>
                <span>{max} Years</span>
            </div>
        </div>
    );
}
