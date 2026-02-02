import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { InputCard } from './components/InputCard';
import { ResultsPanel } from './components/ResultsPanel';
import { BreakdownTable } from './components/BreakdownTable';
import { SEOText } from './components/SEOText';
import { Footer } from './components/Footer';
import { AdContainer } from './components/AdContainer';
import { calculateExteriorPaintCost, type ExteriorPaintInput } from './logic/exteriorPaintCalculations';

const App: React.FC = () => {
    const [input, setInput] = useState<ExteriorPaintInput>({
        squareFeet: 2000,
        stories: '2',
        sidingType: 'vinyl',
        paintQuality: 'midrange',
        coats: 2,
        surfaceCondition: 'good',
        includeTrim: true,
        includeDetails: false
    });

    const handleChange = (field: keyof ExteriorPaintInput, value: string | number | boolean) => {
        setInput(prev => ({ ...prev, [field]: value }));
    };

    const result = useMemo(() => calculateExteriorPaintCost(input), [input]);

    return (
        <div className="container">
            <Header />
            <main>
                <InputCard values={input} onChange={handleChange} />
                <ResultsPanel result={result} squareFeet={input.squareFeet} />
                <AdContainer slotId="native-mid" />
                <BreakdownTable result={result} />
                <SEOText />
            </main>
            <Footer />
            <AdContainer slotId="sticky-footer" sticky />
        </div>
    );
};

export default App;
