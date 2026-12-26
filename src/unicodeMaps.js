export const toStrikethrough = (text) => {
    return [...text]
        .map((char) => (char === '\n' || char === '\r' || char.trim() === '' ? char : `${char}\u0336`))
        .join('');
};

export const toUnderline = (text) => {
    return [...text]
        .map((char) => (char === '\n' || char === '\r' ? char : `${char}\u0332`))
        .join('');
};

export const toSmallCaps = (text) => {
    return [...text]
        .map((char) => unicodeMaps.smallcapsMap[char] ?? char) // Le maiuscole restano maiuscole naturali!
        .join('');
};

export const toDoubleStruck = (text) => {
    const doubleStruckExceptions = {
        C: '\u2102', // ℂ
        H: '\u210D', // ℍ
        N: '\u2115', // ℕ
        P: '\u2119', // ℙ
        Q: '\u211A', // ℚ
        R: '\u211D', // ℝ
        Z: '\u2124', // ℤ
    };

    return [...text]
        .map((char) => {
            if (doubleStruckExceptions[char]) return doubleStruckExceptions[char];
            const code = char.charCodeAt(0);
            if (code >= 65 && code <= 90) return String.fromCodePoint(0x1D538 + (code - 65)); // A-Z
            if (code >= 97 && code <= 122) return String.fromCodePoint(0x1D552 + (code - 97)); // a-z
            if (code >= 48 && code <= 57) return String.fromCodePoint(0x1D7D8 + (code - 48)); // 0-9
            return char;
        }).join('');
};

export const unicodeMaps = {
    boldSansSerif: {
        A:"1d5d4", B:"1d5d5", C:"1d5d6", D:"1d5d7", E:"1d5d8", F:"1d5d9", G:"1d5da", H:"1d5db", I:"1d5dc", J:"1d5dd", K:"1d5de", L:"1d5df", M:"1d5e0", N:"1d5e1", O:"1d5e2", P:"1d5e3", Q:"1d5e4", R:"1d5e5", S:"1d5e6", T:"1d5e7", U:"1d5e8", V:"1d5e9", W:"1d5ea", X:"1d5eb", Y:"1d5ec", Z:"1d5ed",
    
        a:"1d5ee", b:"1d5ef", c:"1d5f0", d:"1d5f1", e:"1d5f2", f:"1d5f3", g:"1d5f4", h:"1d5f5", i:"1d5f6", j:"1d5f7", k:"1d5f8", l:"1d5f9", m:"1d5fa", n:"1d5fb", o:"1d5fc", p:"1d5fd", q:"1d5fe", r:"1d5ff", s:"1d600", t:"1d601", u:"1d602", v:"1d603", w:"1d604", x:"1d605", y:"1d606", z:"1d607"
    },
    
    italicSansSerif: {
        A:"1d608", B:"1d609", C:"1d60a", D:"1d60b", E:"1d60c", F:"1d60d", G:"1d60e", H:"1d60f", I:"1d610", J:"1d611", K:"1d612", L:"1d613", M:"1d614", N:"1d615", O:"1d616", P:"1d617", Q:"1d618", R:"1d619", S:"1d61a", T:"1d61b", U:"1d61c", V:"1d61d", W:"1d61e", X:"1d61f", Y:"1d620", Z:"1d621",
    
        a:"1d622", b:"1d623", c:"1d624", d:"1d625", e:"1d626", f:"1d627", g:"1d628", h:"1d629", i:"1d62a", j:"1d62b", k:"1d62c", l:"1d62d", m:"1d62e", n:"1d62f", o:"1d630", p:"1d631", q:"1d632", r:"1d633", s:"1d634", t:"1d635", u:"1d636", v:"1d637", w:"1d638", x:"1d639", y:"1d63a", z:"1d63b"
    },
    
    boldItalicSansSerif: {
        A:"1d63c", B:"1d63d", C:"1d63e", D:"1d63f", E:"1d640", F:"1d641", G:"1d642", H:"1d643", I:"1d644", J:"1d645", K:"1d646", L:"1d647", M:"1d648", N:"1d649", O:"1d64a", P:"1d64b", Q:"1d64c", R:"1d64d", S:"1d64e", T:"1d64f", U:"1d650", V:"1d651", W:"1d652", X:"1d653", Y:"1d654", Z:"1d655",
    
        a:"1d656", b:"1d657", c:"1d658", d:"1d659", e:"1d65a", f:"1d65b", g:"1d65c", h:"1d65d", i:"1d65e", j:"1d65f", k:"1d660", l:"1d661", m:"1d662", n:"1d663", o:"1d664", p:"1d665", q:"1d666", r:"1d667", s:"1d668", t:"1d669", u:"1d66a", v:"1d66b", w:"1d66c", x:"1d66d", y:"1d66e", z:"1d66f"
    },

    boldSerif: {
        A:"1d400", B:"1d401", C:"1d402", D:"1d403", E:"1d404", F:"1d405", G:"1d406", H:"1d407", I:"1d408", J:"1d409", K:"1d40a", L:"1d40b", M:"1d40c", N:"1d40d", O:"1d40e", P:"1d40f", Q:"1d410", R:"1d411", S:"1d412", T:"1d413", U:"1d414", V:"1d415", W:"1d416", X:"1d417", Y:"1d418", Z:"1d419", 

        a:"1d41a", b:"1d41b", c:"1d41c", d:"1d41d", e:"1d41e", f:"1d41f", g:"1d420", h:"1d421", i:"1d422", j:"1d423", k:"1d424", l:"1d425", m:"1d426", n:"1d427", o:"1d428", p:"1d429", q:"1d42a", r:"1d42b", s:"1d42c", t:"1d42d", u:"1d42e", v:"1d42f", w:"1d430", x:"1d431", y:"1d432", z:"1d433"
    },

    boldItalicSerif: {
        A:"1d468", B:"1d469", C:"1d46a", D:"1d46b", E:"1d46c", F:"1d46d", G:"1d46e", H:"1d46f", I:"1d470", J:"1d471", K:"1d472", L:"1d473", M:"1d474", N:"1d475", O:"1d476", P:"1d477", Q:"1d478", R:"1d479", S:"1d47a", T:"1d47b", U:"1d47c", V:"1d47d", W:"1d47e", X:"1d47f", Y:"1d480", Z:"1d481",

        a:"1d482", b:"1d483", c:"1d484", d:"1d485", e:"1d486", f:"1d487", g:"1d488", h:"1d489", i:"1d48a", j:"1d48b", k:"1d48c", l:"1d48d", m:"1d48e", n:"1d48f", o:"1d490", p:"1d491", q:"1d492", r:"1d493", s:"1d494", t:"1d495", u:"1d496", v:"1d497", w:"1d498", x:"1d499", y:"1d49a", z:"1d49b"
    },
    
    handwrite: {
        A:"1d4d0", B:"1d4d1", C:"1d4d2", D:"1d4d3", E:"1d4d4", F:"1d4d5", G:"1d4d6", H:"1d4d7", I:"1d4d8", J:"1d4d9", K:"1d4da", L:"1d4db", M:"1d4dc", N:"1d4dd", O:"1d4de", P:"1d4df", Q:"1d4e0", R:"1d4e1", S:"1d4e2", T:"1d4e3", U:"1d4e4", V:"1d4e5", W:"1d4e6", X:"1d4e7", Y:"1d4e8", Z:"1d4e9",
    
        a:"1d4ea", b:"1d4eb", c:"1d4ec", d:"1d4ed", e:"1d4ee", f:"1d4ef", g:"1d4f0", h:"1d4f1", i:"1d4f2", j:"1d4f3", k:"1d4f4", l:"1d4f5", m:"1d4f6", n:"1d4f7", o:"1d4f8", p:"1d4f9", q:"1d4fa", r:"1d4fb", s:"1d4fc", t:"1d4fd", u:"1d4fe", v:"1d4ff", w:"1d500", x:"1d501", y:"1d502", z:"1d503"
    },
    
    gothic: {
        A:"1d56c",B:"1d56d",C:"1d56e",D:"1d56f",E:"1d570",F:"1d571",G:"1d572",H:"1d573",I:"1d574",J:"1d575",K:"1d576",L:"1d577",M:"1d578",N:"1d579",O:"1d57a",P:"1d57b",Q:"1d57c",R:"1d57d",S:"1d57e",T:"1d57f",U:"1d580",V:"1d581",W:"1d582",X:"1d583",Y:"1d584",Z:"1d585",
    
        a:"1d586",b:"1d587",c:"1d588",d:"1d589",e:"1d58a",f:"1d58b",g:"1d58c",h:"1d58d",i:"1d58e",j:"1d58f",k:"1d590",l:"1d591",m:"1d592",n:"1d593",o:"1d594",p:"1d595",q:"1d596",r:"1d597",s:"1d598",t:"1d599",u:"1d59a",v:"1d59b",w:"1d59c",x:"1d59d",y:"1d59e",z:"1d59f"
    },

    monospace: {
        A:"1d670", B:"1d671", C:"1d672", D:"1d673", E:"1d674", F:"1d675", G:"1d676", H:"1d677", I:"1d678", J:"1d679", K:"1d67a", L:"1d67b", M:"1d67c", N:"1d67d", O:"1d67e", P:"1d67f", Q:"1d680", R:"1d681", S:"1d682", T:"1d683", U:"1d684", V:"1d685", W:"1d686", X:"1d687", Y:"1d688", Z:"1d689", 

        a:"1d68a", b:"1d68b", c:"1d68c", d:"1d68d", e:"1d68e", f:"1d68f", g:"1d690", h:"1d691", i:"1d692", j:"1d693", k:"1d694", l:"1d695", m:"1d696", n:"1d697", o:"1d698", p:"1d699", q:"1d69a", r:"1d69b", s:"1d69c", t:"1d69d", u:"1d69e", v:"1d69f", w:"1d6a0", x:"1d6a1", y:"1d6a2", z:"1d6a3"            
    },
    smallcapsMap: {
        a: 'ᴀ', b: 'ʙ', c: 'ᴄ', d: 'ᴅ', e: 'ᴇ', f: 'ꜰ', g: 'ɢ', h: 'ʜ', i: 'ɪ',
        j: 'ᴊ', k: 'ᴋ', l: 'ʟ', m: 'ᴍ', n: 'ɴ', o: 'ᴏ', p: 'ᴘ', q: 'ǫ', r: 'ʀ',
        s: 'ꜱ', t: 'ᴛ', u: 'ᴜ', v: 'ᴠ', w: 'ᴡ', x: 'x', y: 'ʏ', z: 'ᴢ',
    },
};
