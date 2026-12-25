const commonFAQ = [
    {
        question: 'Does SocialFormatter use Markdown or HTML?',
        answer: 'No. It converts regular letters into Unicode characters that look bold, italic, script, gothic, or monospace. That makes the result pasteable on platforms that do not support Markdown.',
    },
    {
        question: 'Will formatted Unicode text work on every social network?',
        answer: 'It usually works across major platforms, but rendering can vary by app, device, browser, and font support. Always preview important posts before publishing.',
    },
    {
        question: 'Is Unicode styling good for accessibility?',
        answer: 'Use it sparingly. Screen readers and search systems may treat decorative Unicode characters differently from normal text, so keep critical content readable.',
    },
    {
        question: 'Can I preview how my formatted post will look before publishing?',
        answer: 'Yes. SocialFormatter includes built-in live feed previews for X (Twitter), LinkedIn, Instagram, Facebook, TikTok, YouTube, Threads, and Discord so you can check spacing, line breaks, and readability before posting.',
    },
    {
        question: 'Can I customize the profile name and avatar in the post preview?',
        answer: 'Yes. You can enter your own display name/username, and profile avatar in the settings panel, clicking/tapping on the gear icon in the preview bar. Your custom profile details are saved locally in your browser (localStorage) without creating an account or uploading data to a server.',
    },
];

export default commonFAQ;