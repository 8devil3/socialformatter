<template>
    <!-- text style -->
    <div class="grid grid-cols-1 gap-2 mt-5 lg:grid-cols-3 lg:grid-rows-2">
        <fieldset
            v-for="group in styleGroups"
            :key="group.label"
            class="grid gap-2 p-2 border-2 rounded-xl"
            :class="[group.borderClass, group.gridClass]"
        >
            <legend class="px-1 text-xs font-bold">{{ group.label }}</legend>

            <Button
                v-for="style in group.styles"
                :key="style.key"
                :title="style.title"
                :class="group.buttonClass"
                @click="applyStyle(style.key)"
            >
                {{ style.label }}
            </Button>
        </fieldset>
    </div>
    <!-- / -->

    <!-- writing inputs -->
    <div class="grid grid-cols-1 gap-3 lg:gap-6 mt-4 lg:grid-cols-5">
        <!-- input -->
        <section class="min-w-0 lg:col-span-2">
            <h2 class="text-lg mb-3 font-bold text-base-content h-7.5">Write your text</h2>

            <textarea
                id="input-text"
                ref="inputRef"
                v-model="inputText"
                rows="12"
                placeholder="Type your text here then choose a style."
                autofocus
                class="focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:shadow-inner w-full block bg-base-200 focus:border-violet-500 border-base-content/50 border rounded-lg px-3 py-2.5 resize-y min-h-80"
                @select="storeSelection"
                @keyup="storeSelection"
                @mouseup="storeSelection"
                @input="handleInput"
            />

            <div class="text-xs text-right mt-1 font-semibold text-base-content/50">{{ inputText.length }} chars</div>
        </section>
        <!-- / -->

        <!-- anteprime -->
        <section class="min-w-0 lg:col-span-3">
            <div class="sm:flex sm:items-center sm:gap-2 mb-3">
                <div class="flex justify-between">
                    <h2 class="text-lg font-bold text-base-content h-7.5">
                        Previews

                        <div class="tooltip" data-tip="Click/tap the gear icon on the right to set custom username and avatar.">
                            <i class="fas fa-circle-info text-blue-500 dark:text-warning" />
                        </div>
                    </h2>

                    <button type="button" @click="modal.modal1.showModal()" title="Settings" class="sm:hidden border-b-2 border-b-transparent text-base-content dark:text-warning hover:text-warning/80 transition-colors ml-2">
                        <i class="fas fa-gear" />
                    </button>
                </div>

                <!-- pulsanti anteprime -->
                <div class="flex flex-1 items-center justify-between overflow-x-auto">
                    <div class="flex items-center text-lg">
                        <button
                            v-for="tab in tabs"
                            type="button"
                            :title="tab.title"
                            @click="currentTab = tab.key"
                            class="border-b-2 mx-2"
                            :class="currentTab === tab.key ? 'border-b-primary' : 'border-b-transparent text-base-content/50'"
                        >
                            <i v-if="tab.iconLabel" :class="tab.label" />
                            <template v-else>{{ tab.label }}</template>
                        </button>
                    </div>

                    <button type="button" @click="modal.modal1.showModal()" title="Settings" class="border-b-2 border-b-transparent text-base-content hover:text-base-content/80 dark:text-warning dark:hover:text-warning/80 transition-colors ml-2 hidden sm:inline-block">
                        <i class="fas fa-gear" />
                    </button>
                </div>
                <!-- / -->
            </div>

            <!-- anteprime -->
            <div>
                <textarea
                    v-if="currentTab === 'text'"
                    id="formatted-result"
                    :value="resultText"
                    readonly
                    placeholder="Your formatted text will appear here."
                    class="focus:outline-none focus:ring-2 focus:ring-emerald-500/30 w-full min-h-80 block bg-base-300 border-slate-500 border rounded-lg px-3 py-2.5 resize-y"
                />
                <Facebook v-if="currentTab === 'facebook'" :resultText="resultText" />
                <Twitter v-if="currentTab === 'twitter'" :resultText="resultText" />
                <Instagram v-if="currentTab === 'instagram'" :resultText="resultText" />
                <Linkedin v-if="currentTab === 'linkedin'" :resultText="resultText" />
                <YouTube v-if="currentTab === 'youtube'" :resultText="resultText" />
                <Threads v-if="currentTab === 'threads'" :resultText="resultText" />
                <Discord v-if="currentTab === 'discord'" :resultText="resultText" />
                <TikTok v-if="currentTab === 'tiktok'" :resultText="resultText" />

                <AffiliateLink :currentTab="currentTab" />
            </div>
            <!-- / -->
        </section>
        <!-- / -->
    </div>
    <!-- / -->

    <!-- action buttons -->
    <div class="space-y-8">
        <div class="grid grid-cols-3 gap-2 mt-4">
            <button type="button" @click="copyText()" :disabled="!inputText.length" class="btn btn-success md:text-base" :class="{'text-white' : isCopiedTimeout}">
                <template v-if="!inputText.length">Write something...</template>
                <template v-else-if="!isCopiedTimeout && inputText.length">Copy result</template>
                <template v-else>Copied!<i class="fas fa-check"/></template>
            </button>

            <button type="button" @click="resetAll" class="btn btn-warning md:text-base">
                Reset all
            </button>

            <button type="button" @click="deleteText" class="btn btn-error md:text-base">
                Delete text
            </button>
        </div>

        <!-- tip -->
        <Transition name="fade">
            <div v-show="isCopied" class="text-center">
                <div class="inline-block px-6 py-3 border-2 border-secondary rounded-lg">
                    <p class="mb-2">
                        Saved you some time?<br>
                        Support this free tool on Ko-fi ☕
                    </p>
        
                    <a href='https://ko-fi.com/I5B42D1HYA' target='_blank' class="btn btn-secondary btn-xs">
                        <img src='https://storage.ko-fi.com/cdn/logomarkLogo.png' border='0' alt='Buy Me a Coffee logo' class="h-3" />
                        Buy me a coffee
                    </a>
                </div>
            </div>
        </Transition>
        <!-- / -->
    </div>
    <!-- / -->

    <ModalUserData ref="modal" />
</template>

<script setup>
import { computed, ref, watch } from 'vue';
import { useRoute, onBeforeRouteUpdate } from 'vue-router';
import { getPageByPath } from '../content/pages.js';
import { styleGroups } from '../content/styles.js';
import { unicodeMaps, toUnderline, toSmallCaps, toStrikethrough, toDoubleStruck } from '../unicodeMaps.js';
import Button from './Button.vue';
import Twitter from './SocialPreviews/Twitter.vue';
import Facebook from './SocialPreviews/Facebook.vue';
import Instagram from './SocialPreviews/Instagram.vue';
import Linkedin from './SocialPreviews/Linkedin.vue';
import YouTube from './SocialPreviews/YouTube.vue';
import Threads from './SocialPreviews/Threads.vue';
import Discord from './SocialPreviews/Discord.vue';
import TikTok from './SocialPreviews/TikTok.vue';
import ModalUserData from './ModalUserData.vue';
import AffiliateLink from './AffiliateLink.vue';

const route = useRoute();
const page = computed(() => getPageByPath(route.path));
const currentTab = ref(page.value?.tab ?? 'text');

watch(page, (newPage) => {
    currentTab.value = newPage?.tab ?? 'text';
});

const modal = ref(null);

const inputRef = ref(null);
const inputText = ref('Write a social post, then choose a Unicode style.');
const isCopiedTimeout = ref(false);
const isCopied = ref(false);
const selection = ref({ start: 0, end: 0 });
const formatRanges = ref([]);

const tabs = [
    {
        key: 'text',
        title: 'Text preview',
        label: 'text',
        iconLabel: false,
        active: true
    },
    {
        key: 'twitter',
        title: 'Twitter preview',
        label: 'fa-brands fa-x-twitter',
        iconLabel: true,
        active: false
    },
    {
        key: 'facebook',
        title: 'Facebook preview',
        label: 'fa-brands fa-facebook',
        iconLabel: true,
        active: false
    },
    {
        key: 'instagram',
        title: 'Instagram preview',
        label: 'fa-brands fa-instagram',
        iconLabel: true,
        active: false
    },
    {
        key: 'linkedin',
        title: 'Linkedin preview',
        label: 'fa-brands fa-linkedin',
        iconLabel: true,
        active: false
    },
    {
        key: 'youtube',
        title: 'YouTube preview',
        label: 'fa-brands fa-youtube',
        iconLabel: true,
        active: false
    },
    {
        key: 'threads',
        title: 'Threads preview',
        label: 'fa-brands fa-threads',
        iconLabel: true,
        active: false
    },
    {
        key: 'discord',
        title: 'Discord preview',
        label: 'fa-brands fa-discord',
        iconLabel: true,
        active: false
    },
    {
        key: 'tiktok',
        title: 'TikTok preview',
        label: 'fa-brands fa-tiktok',
        iconLabel: true,
        active: false
    },
];

const reverseMap = Object.values(unicodeMaps).reduce((map, unicodeMap) => {
    Object.entries(unicodeMap).forEach(([plainLetter, codePoint]) => {
        map[codePoint.toLowerCase()] = plainLetter;
    });

    return map;
}, {});

const normalizeText = (text = '') => Array.from(text).map((character) => {
    const codePoint = character.codePointAt(0).toString(16);
    return reverseMap[codePoint] ?? character;
}).join('');

const transformText = (text = '', styleKey = null) => {
    const plainText = normalizeText(text);

    if (!styleKey) return plainText;

    const unicodeMap = unicodeMaps[styleKey];

    if(styleKey === 'underline'){
        return toUnderline(text);
    } else if (styleKey === 'smallcaps'){
        return toSmallCaps(text);
    } else if (styleKey === 'strikethrough'){
        return toStrikethrough(text);
    } else if (styleKey === 'doublestruck'){
        return toDoubleStruck(text);
    } else {
        if (!unicodeMap) return plainText;

        return Array.from(plainText).map((character) => {
            const codePoint = unicodeMap[character];
            return codePoint ? String.fromCodePoint(parseInt(codePoint, 16)) : character;
        }).join('');
    }
};

const resultText = computed(() => {
    const sourceText = inputText.value;
    let cursor = 0;
    let output = '';

    const orderedRanges = [...formatRanges.value].sort((a, b) => a.start - b.start);

    orderedRanges.forEach((range) => {
        output += sourceText.slice(cursor, range.start);
        output += transformText(sourceText.slice(range.start, range.end), range.styleKey);
        cursor = range.end;
    });

    output += sourceText.slice(cursor);
    return output;
});

onBeforeRouteUpdate((to) => {
    inputText.value = getPageByPath(to.path).defaultText;
    formatRanges.value = [];
    selection.value = { start: 0, end: 0 };
});

const storeSelection = () => {
    const textarea = inputRef.value;
    if (!textarea) return;

    selection.value = {
        start: textarea.selectionStart,
        end: textarea.selectionEnd,
    };
};

const handleInput = () => {
    const normalizedValue = normalizeText(inputText.value);

    if (inputText.value !== normalizedValue) {
        inputText.value = normalizedValue;
    }

    formatRanges.value = [];
    storeSelection();
};

const getSelectedRange = () => {
    const textLength = inputText.value.length;
    const { start, end } = selection.value;

    if (start !== end) return { start, end };

    return { start: 0, end: textLength };
};

const applyStyle = (styleKey) => {
    const { start, end } = getSelectedRange();

    if (start === end) return;

    formatRanges.value = formatRanges.value.flatMap((range) => {
        if (range.end <= start || range.start >= end) return [range];

        const remainingRanges = [];

        if (range.start < start) {
            remainingRanges.push({ ...range, end: start });
        }

        if (range.end > end) {
            remainingRanges.push({ ...range, start: end });
        }

        return remainingRanges;
    });

    formatRanges.value.push({ start, end, styleKey });
};

const resetAll = () => {
    formatRanges.value = [];
    inputText.value = normalizeText(inputText.value);
};

const copyText = async () => {
    if (!resultText.value) return;

    await navigator.clipboard.writeText(resultText.value);
    isCopiedTimeout.value = true;
    isCopied.value = true;

    setTimeout(() => {
        isCopiedTimeout.value = false;
    }, 2000);
};

const deleteText = () => {
    formatRanges.value = [];
    inputText.value = '';
};
</script>
