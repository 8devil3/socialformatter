<template>
    <div class="bg-white dark:bg-neutral-950 p-4 font-roboto overflow-hidden">
        <div class="flex items-center gap-2 overflow-hidden">
            <Avatar />
            <div class="overflow-hidden">
                <div class="font-bold truncate">
                    {{ username }} <i class="fas fa-circle-check text-[10px] text-neutral-500" />
                </div>
                <div class="text-xs text-neutral-500">
                    510K subscribers
                </div>
            </div>
            <span class="bg-black dark:bg-white px-3.5 py-2.5 text-xs font-semibold rounded-full text-white dark:text-black ml-auto sm:ml-4 shrink-0">
                Subscribe
            </span>
        </div>

        <div class="p-3 bg-neutral-100 rounded-lg dark:bg-neutral-800/80 text-sm mt-4">
            <div class="font-bold">
                142K views&nbsp;&nbsp;&nbsp;2 years ago
            </div>
            <textarea
                id="youtube-result"
                :value="props.resultText"
                readonly
                placeholder="Your formatted text will appear here."
                class="focus:outline-none resize-none w-full field-sizing-content"
            />
        </div>
    </div>
</template>

<script setup>
import { username } from '../../content/store.js';
import Avatar from './Avatar.vue';

const props = defineProps({
    resultText: String,    
});

</script>
