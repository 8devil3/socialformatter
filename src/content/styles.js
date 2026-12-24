export const styleSamples = {
    boldSansSerif: '\u{1D5D5}\u{1D5FC}\u{1D5F9}\u{1D5F1}',
    italicSansSerif: '\u{1D62A}\u{1D635}\u{1D622}\u{1D62D}\u{1D62A}\u{1D624}',
    boldItalicSansSerif: '\u{1D63D}\u{1D664}\u{1D661}\u{1D659} \u{1D65E}\u{1D669}\u{1D656}\u{1D661}\u{1D65E}\u{1D658}',
    boldSerif: '\u{1D401}\u{1D428}\u{1D425}\u{1D41D}',
    boldItalicSerif: '\u{1D469}\u{1D490}\u{1D48D}\u{1D485} \u{1D48A}\u{1D495}\u{1D482}\u{1D48D}\u{1D48A}\u{1D484}',
    handwrite: '\u{1D4D7}\u{1D4EA}\u{1D4F7}\u{1D4ED}\u{1D500}\u{1D4FB}\u{1D4F2}\u{1D4FD}\u{1D4EE}',
    gothic: '\u{1D572}\u{1D594}\u{1D599}\u{1D58D}\u{1D58E}\u{1D588}',
    monospace: '\u{1D67C}\u{1D698}\u{1D697}\u{1D698}\u{1D69C}\u{1D699}\u{1D68A}\u{1D68C}\u{1D68E}',
};

export const styleGroups = [
    {
        label: 'Sans serif',
        borderClass: 'border-blue-600',
        buttonClass: 'bg-blue-600 hover:bg-blue-500',
        gridClass: 'grid-cols-3 lg:grid-cols-none lg:auto-cols-auto lg:grid-flow-col',
        styles: [
            { key: 'boldSansSerif', label: styleSamples.boldSansSerif, title: 'bold sans serif' },
            { key: 'italicSansSerif', label: styleSamples.italicSansSerif, title: 'italic sans serif' },
            { key: 'boldItalicSansSerif', label: styleSamples.boldItalicSansSerif, title: 'bold italic sans serif' },
        ],
    },
    {
        label: 'Serif',
        borderClass: 'border-violet-600',
        buttonClass: 'bg-violet-600 hover:bg-violet-500',
        gridClass: 'grid-cols-2 lg:grid-cols-none lg:auto-cols-auto lg:grid-flow-col',
        styles: [
            { key: 'boldSerif', label: styleSamples.boldSerif, title: 'bold serif' },
            { key: 'boldItalicSerif', label: styleSamples.boldItalicSerif, title: 'bold italic serif' },
        ],
    },
    {
        label: 'Other styles',
        borderClass: 'border-fuchsia-600',
        buttonClass: 'bg-fuchsia-600 hover:bg-fuchsia-500',
        gridClass: 'grid-cols-3 lg:grid-cols-none lg:auto-cols-auto lg:grid-flow-col',
        styles: [
            { key: 'handwrite', label: styleSamples.handwrite, title: 'handwrite' },
            { key: 'gothic', label: styleSamples.gothic, title: 'gothic' },
            { key: 'monospace', label: styleSamples.monospace, title: 'monospace' },
        ],
    },
];