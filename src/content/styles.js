export const styleSamples = {
    boldSansSerif: '𝗕𝗼𝗹𝗱',
    italicSansSerif: '𝘪𝘵𝘢𝘭𝘪𝘤',
    boldItalicSansSerif: '𝘽𝙤𝙡𝙙 𝙞𝙩𝙖𝙡𝙞𝙘',
    boldSerif: '𝐁𝐨𝐥𝐝',
    boldItalicSerif: '𝑩𝒐𝒍𝒅 𝒊𝒕𝒂𝒍𝒊𝒄',
    handwrite: '𝓱𝓪𝓷𝓭𝔀𝓻𝓲𝓽𝓮',
    gothic: '𝖌𝖔𝖙𝖍𝖎𝖈',
    monospace: '𝚖𝚘𝚗𝚘𝚜𝚙𝚊𝚌𝚎',
    strikethrough: 's̶t̶r̶i̶k̶e̶t̶h̶r̶o̶u̶g̶h',
    underline: 'u̲n̲d̲e̲r̲l̲i̲n̲e̲',
    smallcaps: 'ꜱᴍᴀʟʟᴄᴀᴘꜱ',
    doublestruck: '𝕕𝕠𝕦𝕓𝕝𝕖𝕤𝕥𝕣𝕦𝕔𝕜',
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
        label: 'Lines',
        borderClass: 'border-teal-600',
        buttonClass: 'bg-teal-600 hover:bg-teal-500',
        gridClass: 'grid-cols-2 lg:grid-cols-none lg:auto-cols-auto lg:grid-flow-col',
        styles: [
            { key: 'strikethrough', label: styleSamples.strikethrough, title: 'strikethrough' },
            { key: 'underline', label: styleSamples.underline, title: 'underline' },
        ],
    },
    {
        label: 'Decorative',
        borderClass: 'border-fuchsia-700',
        buttonClass: 'bg-fuchsia-700 hover:bg-fuchsia-500',
        gridClass: 'grid-cols-3 lg:grid-cols-none lg:auto-cols-auto lg:grid-flow-col lg:col-span-full',
        styles: [
            { key: 'handwrite', label: styleSamples.handwrite, title: 'handwrite' },
            { key: 'gothic', label: styleSamples.gothic, title: 'gothic' },
            { key: 'monospace', label: styleSamples.monospace, title: 'monospace' },
            { key: 'doublestruck', label: styleSamples.doublestruck, title: 'doublestruck' },
            { key: 'smallcaps', label: styleSamples.smallcaps, title: 'smallcaps' },
        ],
    },
];