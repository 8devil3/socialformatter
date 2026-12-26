const metricoolIcon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" fill="none" class="h-4 -ml-1"><path d="M88.9788 44.0015C84.0975 43.9457 79.3317 45.4713 75.409 48.3453L59.6582 59.0062C57.3998 49.8589 48.9769 44.0017 39.2503 44.0017C27.6318 44.0017 18 52.0163 18 63.9626C18 75.9841 27.6315 83.999 39.2503 83.999C44.2528 84.0463 49.1198 82.3921 53.0363 79.3133L68.3442 68.9521C70.6085 78.1436 79.0582 83.999 88.9787 83.999C100.368 83.999 110 75.9841 110 63.9626C110 52.0162 100.369 44.0015 88.9788 44.0015ZM39.2503 73.7914C34.2822 73.7914 29.7724 69.9351 29.7724 63.9623C29.7724 58.0648 34.2822 54.1328 39.2503 54.1328C43.9897 54.1328 48.4995 58.0648 48.4995 63.9623C48.4995 69.9354 43.9897 73.7914 39.2503 73.7914ZM88.9788 73.7914C84.0106 73.7914 79.501 69.9351 79.501 63.9623C79.501 58.0648 84.0106 54.1328 88.9788 54.1328C93.7183 54.1328 98.228 58.0648 98.228 63.9623C98.228 69.9354 93.7183 73.7914 88.9788 73.7914Z" fill="black"/></svg>';

const typefullyIcon = '<svg viewBox="0 0 60 76" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-3 -ml-1"><path fill-rule="evenodd" clip-rule="evenodd" d="M40.9144 42.5043C41.2343 41.6144 40.9743 41.3345 40.0645 41.6244V41.6144C36.8749 42.6343 31.3456 44.0341 24.9865 42.7843C23.6567 42.5143 23.7367 41.4945 25.0865 41.4245C30.1258 41.1745 38.0047 40.0347 42.2542 35.6652C45.3503 32.4812 47.0048 27.6113 48.8466 22.1899C50.9841 15.8984 53.3739 8.86405 58.562 2.85962C58.6862 2.71513 58.8336 2.56132 58.9853 2.40288C60.031 1.3114 61.2873 0 56.6423 0C33.1845 0 24.678 18.9364 10.3822 50.7606C7.85393 56.3887 5.14463 62.42 2.13953 68.8208C1.88318 69.3646 1.62616 69.8836 1.38357 70.3734C0.689452 71.7749 0.113548 72.9377 0.00981892 73.7602C-0.0701704 74.4401 0.339775 75 1.14967 75C3.95021 74.9725 6.77916 70.0202 9.40189 65.4289C10.5902 63.3486 11.7363 61.3424 12.8181 59.902C14.2079 58.0522 15.5677 57.1924 17.2875 56.7424C18.6405 56.3819 20.1448 56.2122 21.7419 56.0319C23.5556 55.8272 25.4889 55.609 27.4562 55.0826C35.2251 53.0029 39.2446 47.2237 40.9144 42.5043ZM55.7925 67.9509C55.7925 71.8304 52.6429 74.98 48.7635 74.98C44.884 74.98 41.7344 71.8304 41.7344 67.9509C41.7344 64.0714 44.884 60.9219 48.7635 60.9219C52.6429 60.9219 55.7925 64.0714 55.7925 67.9509Z" fill="white"></path></svg>';

const affiliates = {
    twitter: {
        label: 'Writing a thread or scheduling tweets?',
        cta: 'Try Typefully',
        href: 'https://typefully.com/?via=socialformatter',
        icon: typefullyIcon,
    },
    linkedin: {
        label: 'Want to schedule this LinkedIn post for peak reach?',
        cta: 'Schedule with Typefully',
        href: 'https://typefully.com/?via=socialformatter',
        icon: typefullyIcon,
    },
    threads: {
        label: 'Cross-post and schedule to Threads automatically:',
        cta: 'Try Typefully',
        href: 'https://typefully.com/?via=socialformatter',
        icon: typefullyIcon,
    },
    instagram: {
        label: 'Ready to schedule your Instagram post or Reel?',
        cta: 'Plan it on Metricool',
        href: 'https://i.mtr.cool/socialformatter',
        icon: metricoolIcon,
    },
    facebook: {
        label: 'Manage and schedule Facebook page posts in one place:',
        cta: 'Try Metricool',
        href: 'https://i.mtr.cool/socialformatter',
        icon: metricoolIcon,
    },
    tiktok: {
        label: 'Schedule TikTok videos and track analytics:',
        cta: 'Try Metricool',
        href: 'https://i.mtr.cool/socialformatter',
        icon: metricoolIcon,
    },
    youtube: {
        label: 'Plan YouTube uploads and track channel growth:',
        cta: 'Try Metricool',
        href: 'https://i.mtr.cool/socialformatter',
        icon: metricoolIcon,
    },
    // Per 'text' e 'discord' non mostriamo nulla per mantenere la UI pulita
    text: null,
    discord: null,
};

export default affiliates;