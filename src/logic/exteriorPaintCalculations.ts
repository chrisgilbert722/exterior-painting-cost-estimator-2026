export interface ExteriorPaintInput {
    squareFeet: number;
    stories: '1' | '2' | '3+';
    sidingType: 'wood' | 'vinyl' | 'stucco' | 'brick';
    paintQuality: 'basic' | 'midrange' | 'premium';
    coats: 1 | 2;
    surfaceCondition: 'good' | 'minor' | 'major';
    includeTrim: boolean;
    includeDetails: boolean;
}

export interface ExteriorPaintResult {
    totalLow: number;
    totalHigh: number;
    paintCostLow: number;
    paintCostHigh: number;
    laborCostLow: number;
    laborCostHigh: number;
    prepCostLow: number;
    prepCostHigh: number;
    addonCostLow: number;
    addonCostHigh: number;
    costPerSqFtLow: number;
    costPerSqFtHigh: number;
    storiesLabel: string;
    sidingLabel: string;
    qualityLabel: string;
}

export function calculateExteriorPaintCost(input: ExteriorPaintInput): ExteriorPaintResult {
    const sqFt = Math.max(1, input.squareFeet);

    // Base labor costs per sq ft by stories
    const laborCosts: Record<string, { low: number; high: number }> = {
        '1': { low: 2.50, high: 4.00 },
        '2': { low: 3.50, high: 6.00 },
        '3+': { low: 5.00, high: 8.00 }
    };

    // Paint material costs per sq ft per coat
    const paintCosts: Record<string, { low: number; high: number }> = {
        'basic': { low: 0.40, high: 0.70 },
        'midrange': { low: 0.70, high: 1.20 },
        'premium': { low: 1.20, high: 2.20 }
    };

    // Siding type multipliers
    const sidingMultipliers: Record<string, number> = {
        'vinyl': 1.0,
        'wood': 1.10,
        'stucco': 1.15,
        'brick': 1.20
    };

    // Surface prep costs per sq ft
    const prepCosts: Record<string, { low: number; high: number }> = {
        'good': { low: 0, high: 0 },
        'minor': { low: 0.75, high: 1.50 },
        'major': { low: 2.00, high: 4.00 }
    };

    // Get base costs and multipliers
    const labor = laborCosts[input.stories];
    const paint = paintCosts[input.paintQuality];
    const sidingMult = sidingMultipliers[input.sidingType];
    const prep = prepCosts[input.surfaceCondition];

    // Calculate paint material cost (× coats)
    const paintCostLow = Math.round(paint.low * sqFt * input.coats);
    const paintCostHigh = Math.round(paint.high * sqFt * input.coats);

    // Calculate labor cost with siding multiplier
    const laborCostLow = Math.round(labor.low * sqFt * sidingMult);
    const laborCostHigh = Math.round(labor.high * sqFt * sidingMult);

    // Calculate prep cost
    const prepCostLow = Math.round(prep.low * sqFt);
    const prepCostHigh = Math.round(prep.high * sqFt);

    // Calculate base subtotal before add-ons
    const baseLow = paintCostLow + laborCostLow + prepCostLow;
    const baseHigh = paintCostHigh + laborCostHigh + prepCostHigh;

    // Calculate add-on percentages
    let addonMultiplierLow = 0;
    let addonMultiplierHigh = 0;

    if (input.includeTrim) {
        addonMultiplierLow += 0.10;
        addonMultiplierHigh += 0.20;
    }
    if (input.includeDetails) {
        addonMultiplierLow += 0.05;
        addonMultiplierHigh += 0.10;
    }

    const addonCostLow = Math.round(baseLow * addonMultiplierLow);
    const addonCostHigh = Math.round(baseHigh * addonMultiplierHigh);

    // Calculate totals
    const totalLow = baseLow + addonCostLow;
    const totalHigh = baseHigh + addonCostHigh;

    // Cost per sq ft
    const costPerSqFtLow = Math.round((totalLow / sqFt) * 100) / 100;
    const costPerSqFtHigh = Math.round((totalHigh / sqFt) * 100) / 100;

    // Labels
    const storiesLabels: Record<string, string> = {
        '1': '1 Story',
        '2': '2 Stories',
        '3+': '3+ Stories'
    };

    const sidingLabels: Record<string, string> = {
        'vinyl': 'Vinyl Siding',
        'wood': 'Wood Siding',
        'stucco': 'Stucco',
        'brick': 'Brick'
    };

    const qualityLabels: Record<string, string> = {
        'basic': 'Basic Paint',
        'midrange': 'Mid-Range Paint',
        'premium': 'Premium Paint'
    };

    return {
        totalLow,
        totalHigh,
        paintCostLow,
        paintCostHigh,
        laborCostLow,
        laborCostHigh,
        prepCostLow,
        prepCostHigh,
        addonCostLow,
        addonCostHigh,
        costPerSqFtLow,
        costPerSqFtHigh,
        storiesLabel: storiesLabels[input.stories],
        sidingLabel: sidingLabels[input.sidingType],
        qualityLabel: qualityLabels[input.paintQuality]
    };
}
